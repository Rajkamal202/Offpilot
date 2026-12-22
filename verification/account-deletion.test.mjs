import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';

const site = new URL(process.env.OFFPILOT_TEST_URL ?? 'http://127.0.0.1:3100');
const emulator = process.env.FIREBASE_AUTH_EMULATOR_HOST;
const project = process.env.FIREBASE_PROJECT_ID;
assert.ok(['127.0.0.1', 'localhost'].includes(site.hostname), 'Use a local website.');

const endpoint = '/api/account-deletion';

function post(body, { origin = site.origin, cookie, contentType = 'application/json' } = {}) {
  return fetch(new URL(endpoint, site), {
    method: 'POST',
    headers: { origin, 'content-type': contentType, ...(cookie && { cookie }) },
    body: JSON.stringify(body),
  });
}

function cookieFrom(response) {
  assert.match(response.headers.get('set-cookie'), /HttpOnly; SameSite=strict/i);
  return response.headers.get('set-cookie').split(';')[0];
}

test('public pages, canonical metadata, old privacy URL and footer links', async () => {
  for (const [path, title] of [
    ['/privacy-policy', 'Privacy Policy'],
    ['/delete-account', 'Delete Your OffPilot Account'],
    ['/terms', 'Terms of Service'],
    ['/contact', 'Contact OffPilot'],
  ]) {
    const response = await fetch(new URL(path, site));
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, new RegExp('<title>[^<]*' + title));
    assert.match(html, new RegExp('rel="canonical" href="https://[^"]+' + path + '"'));
    const footer = html.split('<footer')[1].split('</footer>')[0];
    for (const href of ['/privacy-policy', '/delete-account', '/terms', '/contact']) {
      assert.ok(footer.includes('href="' + href + '"'), href);
    }
  }
  const legacy = await fetch(new URL('/privacy', site), { redirect: 'manual' });
  assert.equal(legacy.status, 308);
  assert.match(legacy.headers.get('location'), /\/privacy-policy$/);
});

test('uses the confirmed release, operator and support details on the legal pages', async () => {
  const deletion = await (await fetch(new URL('/delete-account', site))).text();
  const privacy = await (await fetch(new URL('/privacy-policy', site))).text();
  const terms = await (await fetch(new URL('/terms', site))).text();
  const contact = await (await fetch(new URL('/contact', site))).text();

  assert.ok(deletion.includes('Delete from the Android app'), 'In-app deletion instructions');
  assert.ok(deletion.includes('Delete from the iOS app'), 'iOS in-app deletion instructions');
  assert.ok(deletion.includes('mailto:official@lightnoteai.com?subject=Delete%20my%20OffPilot%20account'));
  assert.ok(contact.includes('href="mailto:official@lightnoteai.com"'));
  assert.ok(privacy.includes('href="mailto:official@lightnoteai.com"'));
  assert.ok(privacy.includes('Off-pilot'), 'Privacy operator');
  assert.ok(terms.includes('Off-pilot'), 'Terms operator');
  assert.ok(privacy.includes('Version 1.0.0'), 'Policy release version');
  assert.ok(privacy.includes('iOS data and permissions'));
  assert.ok(privacy.includes('iOS Keychain'));
  assert.ok(privacy.includes('StoreKit'));
  for (const inactiveService of ['Cloud Firestore', 'RevenueCat', 'Firebase Analytics']) {
    assert.ok(!privacy.includes(inactiveService), inactiveService);
    assert.ok(!deletion.includes(inactiveService), inactiveService);
  }
});

test('removes the homepage film while retaining the other demos', async () => {
  const home = await (await fetch(new URL('/', site))).text();
  const walkthrough = await (await fetch(new URL('/how-it-works', site))).text();
  assert.ok(!home.includes('id="film"'), 'Standalone homepage film');
  assert.ok(!home.includes('href="/#film"'), 'Retired footer link');
  assert.ok(home.includes('id="demo"'), 'Homepage app demo');
  assert.ok(walkthrough.includes('OffPilot app walkthrough video'), 'How It Works walkthrough');
});

test('validates email and consent and rejects cross-origin requests', async () => {
  const start = { action: 'start', email: 'fake@example.test', confirmed: true };
  for (const input of [{ ...start, email: 'invalid' }, { ...start, confirmed: 'true' }]) {
    const response = await post(input);
    assert.equal(response.status, 400);
    assert.match(response.headers.get('cache-control'), /no-store/);
  }
  assert.equal((await post(start, { origin: 'https://example.test' })).status, 403);
  assert.equal((await post(start, { contentType: 'text/plain' })).status, 415);
  assert.equal((await post({ ...start, ignored: 'x'.repeat(17_000) })).status, 413);
});

test('returns an unavailable error without a verified deletion configuration', { skip: !!emulator }, async () => {
  const response = await post({ action: 'start', email: 'fake@example.test', confirmed: true });
  assert.equal(response.status, 503);
  assert.equal(response.headers.get('set-cookie'), null);
});

test('deletes only the verified Firebase account and safely handles concurrent retries', { skip: !emulator }, async () => {
  assert.match(emulator, /^(127\.0\.0\.1|localhost):\d+$/);
  assert.match(project, /^demo-/);
  const auth = new URL('/identitytoolkit.googleapis.com/v1/accounts:', 'http://' + emulator);
  const password = randomUUID();
  const owner = randomUUID() + '@example.test';
  const other = randomUUID() + '@example.test';

  async function authRequest(action, body) {
    return fetch(auth.href + action + '?key=demo-key', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  }

  for (const email of [owner, other]) {
    const created = await authRequest('signUp', { email, password, returnSecureToken: true });
    assert.equal(created.status, 200);
  }

  assert.equal((await post({ action: 'delete' })).status, 401);
  const start = await post({ action: 'start', email: owner, confirmed: true });
  assert.equal(start.status, 200);
  assert.equal((await start.json()).status, 'received');
  const intent = cookieFrom(start);

  assert.equal((await post({ action: 'delete' }, { cookie: intent })).status, 401);
  assert.equal((await post({ action: 'password', email: other, password }, { cookie: intent })).status, 401);
  assert.equal((await post({ action: 'password', email: owner, password: 'wrong' }, { cookie: intent })).status, 401);
  assert.equal((await post({ action: 'google', credential: 'invalid.token.value' }, { cookie: intent })).status, 401);

  const verify = await post({ action: 'password', email: owner, password }, { cookie: intent });
  assert.equal(verify.status, 200);
  assert.equal((await verify.json()).status, 'verified');
  const proof = cookieFrom(verify);
  const tampered = proof.replace(/.$/, (value) => value === 'a' ? 'b' : 'a');
  assert.equal((await post({ action: 'delete' }, { cookie: tampered })).status, 401);
  for (const response of await Promise.all([
    post({ action: 'delete' }, { cookie: proof }),
    post({ action: 'delete' }, { cookie: proof }),
  ])) {
    assert.equal(response.status, 200);
    assert.equal((await response.json()).status, 'deleted');
    assert.match(response.headers.get('set-cookie'), /Max-Age=0/);
  }
  assert.equal((await authRequest('signInWithPassword', { email: owner, password })).status, 400);
  assert.equal((await authRequest('signInWithPassword', { email: other, password })).status, 200);
});

test('deletion approval is invalidated by MFA enrollment or token revocation', { skip: !emulator }, async () => {
  assert.match(emulator, /^(127\.0\.0\.1|localhost):\d+$/);
  assert.match(project, /^demo-/);
  const { initializeApp } = await import('firebase-admin/app');
  const { getAuth } = await import('firebase-admin/auth');
  const auth = getAuth(initializeApp({ projectId: project }, 'offpilot-mfa-test'));
  for (const change of ['mfa', 'revoke']) {
    const email = randomUUID() + '@example.test';
    const password = randomUUID();
    const { uid, tokensValidAfterTime } = await auth.createUser({ email, password, emailVerified: true });

    const start = await post({ action: 'start', email, confirmed: true });
    const verify = await post({ action: 'password', email, password }, { cookie: cookieFrom(start) });
    assert.equal(verify.status, 200);
    const proof = cookieFrom(verify);

    if (change === 'mfa') {
      await auth.updateUser(uid, {
        multiFactor: { enrolledFactors: [{ uid: randomUUID(), factorId: 'phone', phoneNumber: '+16505550123' }] },
      });
      assert.equal((await auth.getUser(uid)).multiFactor.enrolledFactors.length, 1);
    } else {
      // Firebase records token revocation at whole-second precision.
      const nextSecond = Date.parse(tokensValidAfterTime) + 1100;
      await new Promise((resolve) => setTimeout(resolve, Math.max(0, nextSecond - Date.now()) || 1));
      await auth.revokeRefreshTokens(uid);
      assert.notEqual((await auth.getUser(uid)).tokensValidAfterTime, tokensValidAfterTime);
    }

    assert.equal((await post({ action: 'delete' }, { cookie: proof })).status, change === 'mfa' ? 403 : 401);
    assert.equal((await auth.getUser(uid)).uid, uid);
  }
});

test('an Apple-linked account uses in-app revocation instead of browser deletion', { skip: !emulator }, async () => {
  assert.match(emulator, /^(127\.0\.0\.1|localhost):\d+$/);
  assert.match(project, /^demo-/);
  const { initializeApp } = await import('firebase-admin/app');
  const { getAuth } = await import('firebase-admin/auth');
  const auth = getAuth(initializeApp({ projectId: project }, 'offpilot-apple-linked-test'));
  const email = randomUUID() + '@example.test';
  const password = randomUUID();
  const { uid } = await auth.createUser({ email, password, emailVerified: true });
  await auth.updateUser(uid, { providerToLink: { providerId: 'apple.com', uid: randomUUID() } });
  try {
    assert.ok((await auth.getUser(uid)).providerData.some(({ providerId }) => providerId === 'apple.com'));
    const start = await post({ action: 'start', email, confirmed: true });
    const verification = await post({ action: 'password', email, password }, { cookie: cookieFrom(start) });
    assert.equal(verification.status, 403);
    assert.match(await verification.text(), /OffPilot iOS app/);
    assert.equal((await auth.getUser(uid)).uid, uid);
  } finally {
    await auth.deleteUser(uid);
  }
});

test('rate limits bursts before contacting Firebase', async () => {
  const results = await Promise.all(Array.from({ length: 40 }, () => post({})));
  const blocked = results.find((response) => response.status === 429);
  assert.ok(blocked);
  assert.ok(Number(blocked.headers.get('retry-after')) > 0);
});
