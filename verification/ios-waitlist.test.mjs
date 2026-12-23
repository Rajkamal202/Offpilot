import assert from 'node:assert/strict';
import test from 'node:test';

const site = new URL(process.env.OFFPILOT_TEST_URL ?? 'http://127.0.0.1:3100');
assert.ok(['127.0.0.1', 'localhost'].includes(site.hostname), 'Use a local website.');
const liveEmail = process.env.OFFPILOT_TEST_WAITLIST_EMAIL;
const unavailable = process.env.OFFPILOT_TEST_WAITLIST_UNAVAILABLE === '1';
if (liveEmail) {
  assert.match(liveEmail, /^offpilot-integration-qa-[a-z0-9]+@example\.com$/);
  assert.ok(!unavailable, 'Run the live and unavailable-provider checks separately.');
}
function post(body, { origin = site.origin, contentType = 'application/json', path = '/api/waitlist' } = {}) {
  return fetch(new URL(path, site), {
    method: 'POST',
    headers: { origin, 'content-type': contentType },
    body: JSON.stringify(body),
  });
}

test('the homepage links to the chooser and both shareable waitlists', async () => {
  const home = await fetch(site);
  assert.equal(home.status, 200);
  const homeHtml = await home.text();
  assert.match(homeHtml, /href="\/waitlist\?source=home-hero"/);
  assert.match(homeHtml, /href="\/android-waitlist\?source=home-launch"/);
  assert.match(homeHtml, /href="\/ios-waitlist\?source=home-launch"/);
  assert.match(homeHtml, /2027-01-01T00:00:00\+05:30/);

  for (const platform of ['android', 'ios']) {
    const path = `/${platform}-waitlist`;
    const page = await fetch(new URL(path + '?source=home-hero', site));
    assert.equal(page.status, 200);
    const html = await page.text();
    assert.match(html, new RegExp(`rel="canonical" href="https://[^"]+${path}"`));
    assert.match(html, /Reserve my spot/);
    assert.match(html, /for="waitlist-email"/);
  }
});

test('recognized phones go to their platform and desktop can choose either', async () => {
  const url = new URL('/waitlist?source=home-hero', site);
  for (const [agent, path] of [
    ['Mozilla/5.0 (Linux; Android 14; Pixel 8)', '/android-waitlist'],
    ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', '/ios-waitlist'],
  ]) {
    const response = await fetch(url, { headers: { 'user-agent': agent }, redirect: 'manual' });
    assert.equal(response.status, 307);
    assert.equal(response.headers.get('location'), path + '?source=home-hero');
  }

  const desktop = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)' } });
  assert.equal(desktop.status, 200);
  const html = await desktop.text();
  assert.match(html, /href="\/android-waitlist\?source=home-hero"/);
  assert.match(html, /href="\/ios-waitlist\?source=home-hero"/);

  const campaign = await fetch(new URL('/waitlist?utm_source=Creator%20Referral', site), {
    headers: { 'user-agent': 'Mozilla/5.0 (Linux; Android 14; Pixel 8)' },
    redirect: 'manual',
  });
  assert.equal(campaign.headers.get('location'), '/android-waitlist?source=creator%20referral');
});

test('the endpoint rejects invalid email or platform, excessive input, honeypot and cross-origin requests', async () => {
  const email = 'waitlist@example.test';
  const android = { email, platform: 'android' };
  assert.equal((await post(android, { origin: 'https://example.test' })).status, 403);
  assert.equal((await post(android, { contentType: 'text/plain' })).status, 415);
  assert.equal((await post({ ...android, website: 'bot.example.test' })).status, 400);
  assert.equal((await post({ ...android, padding: 'a'.repeat(2048) })).status, 413);
  assert.equal((await post({ email, platform: 'chrome' })).status, 400);
  const invalid = await post({ email: 'a..b@example.test', platform: 'ios' });
  assert.equal(invalid.status, 400);
  assert.equal(invalid.headers.get('cache-control'), 'no-store');
  assert.equal((await invalid.json()).field, 'email');
  assert.equal((await post({ email: '=example@example.test', platform: 'ios' })).status, 400);
});

test('each platform accepts one signup and the legacy route recognizes an existing iOS signup', { skip: !liveEmail }, async () => {
  for (const platform of ['android', 'ios']) {
    const result = await post({ email: liveEmail, platform, source: `integration-test-${platform}` });
    assert.equal(result.status, 201);
    assert.deepEqual(await result.json(), { status: 'joined' });

    const options = platform === 'ios' ? { path: '/api/ios-waitlist' } : {};
    const duplicate = await post({ email: ` ${liveEmail.toUpperCase()} `, platform }, options);
    assert.equal(duplicate.status, 409);
    assert.deepEqual(await duplicate.json(), { status: 'duplicate' });
  }
});

test('an unavailable provider produces a retryable error', { skip: !unavailable }, async () => {
  const response = await post({ email: 'waitlist@example.test', platform: 'ios' });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /try again/i);
});

test('rapid attempts trigger a rate limit with a retry interval', async () => {
  const responses = await Promise.all(Array.from({ length: 5 }, () => post({ email: 'invalid' })));
  const limited = responses.find((response) => response.status === 429);
  assert.ok(limited);
  assert.ok(Number(limited.headers.get('retry-after')) > 0);
});
