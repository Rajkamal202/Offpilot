import assert from 'node:assert/strict';
import test from 'node:test';

import { registerWaitlistEmail } from '../src/lib/waitlist-apps-script.ts';
import { waitlistSourceFromQuery } from '../src/lib/waitlist.ts';

const scriptUrl = 'https://script.google.com/macros/s/synthetic-deployment/exec';
const resultUrl = 'https://script.googleusercontent.com/macros/echo?user_content_key=test';
process.env.GOOGLE_APPS_SCRIPT_URL = scriptUrl;

test('posts the registration once and retrieves the confirmed result with a GET', async () => {
  const calls = [];
  const result = await registerWaitlistEmail('person@example.test', 'android', 'creator referral', async (url, options) => {
    calls.push({ url, options });
    return calls.length === 1
      ? new Response(null, { status: 302, headers: { Location: resultUrl } })
      : Response.json({ success: true, message: 'Successfully registered!' });
  });
  assert.equal(result, 'joined');
  assert.equal(calls.length, 2);
  assert.equal(calls[0].url.href, scriptUrl);
  assert.equal(calls[0].options.method, 'POST');
  assert.deepEqual(JSON.parse(calls[0].options.body), {
    email: 'person@example.test', platform: 'android', source: 'creator referral',
  });
  assert.equal(calls[1].url.href, resultUrl);
  assert.equal(calls[1].options.method ?? 'GET', 'GET');
  assert.equal(calls[1].options.body, undefined);
  assert.equal(calls[1].options.signal, calls[0].options.signal);
});

test('reports the deployed duplicate response without reporting a successful insert', async () => {
  const result = await registerWaitlistEmail('person@example.test', 'ios', null, async (_url, options) => {
    assert.equal(JSON.parse(options.body).source, '');
    return Response.json({ success: false, message: 'You are already registered!' });
  });
  assert.equal(result, 'duplicate');
});

test('rejects unexpected redirects, errors, and malformed confirmations', async () => {
  for (const response of [
    new Response(null, { status: 302, headers: { Location: 'https://accounts.google.com/' } }),
    new Response(null, { status: 307, headers: { Location: resultUrl } }),
    new Response('<html>Service unavailable</html>', { headers: { 'Content-Type': 'text/html' } }),
    new Response('{', { headers: { 'Content-Type': 'application/json' } }),
    Response.json({ success: 'true' }),
    Response.json({ success: false, message: 'Write failed' }),
    Response.json({ success: true }, { status: 500 }),
  ]) {
    await assert.rejects(registerWaitlistEmail('person@example.test', 'ios', null, async () => response));
  }
  await assert.rejects(
    registerWaitlistEmail('person@example.test', 'ios', null, async () => {
      throw new DOMException('Timed out', 'TimeoutError');
    }),
    { name: 'TimeoutError' },
  );
});

test('carries a provided campaign tag and drops missing or unsafe sources', () => {
  assert.equal(waitlistSourceFromQuery({ utm_source: 'Instagram', source: 'home-hero' }), 'instagram');
  assert.equal(waitlistSourceFromQuery({ source: 'Creator referral' }), 'creator referral');
  assert.equal(waitlistSourceFromQuery({ source: '=formula' }), null);
  assert.equal(waitlistSourceFromQuery({}), null);
});
