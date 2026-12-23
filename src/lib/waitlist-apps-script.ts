import 'server-only';

import type { WaitlistPlatform } from './waitlist';

export async function registerWaitlistEmail(
  email: string,
  platform: WaitlistPlatform,
  source: string | null,
  request = fetch,
) {
  const configuredUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  if (!configuredUrl) throw new Error('The waitlist endpoint is unavailable.');

  const url = new URL(configuredUrl);
  if (
    url.origin !== 'https://script.google.com' || url.username || url.password || url.search || url.hash ||
    !/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname)
  ) {
    throw new Error('The waitlist endpoint configuration is invalid.');
  }

  const signal = AbortSignal.timeout(12_000);
  let response = await request(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, platform, source: source ?? '' }),
    cache: 'no-store',
    redirect: 'manual',
    signal,
  });

  // Apps Script serves the original POST result from a one-time URL. Only the GET follows it.
  if (response.status === 302 || response.status === 303) {
    const location = response.headers.get('location');
    if (!location) throw new Error('The waitlist response redirect is missing.');
    const resultUrl = new URL(location, url);
    if (
      resultUrl.origin !== 'https://script.googleusercontent.com' || resultUrl.pathname !== '/macros/echo' ||
      resultUrl.username || resultUrl.password
    ) {
      throw new Error('The waitlist response redirect is invalid.');
    }
    response = await request(resultUrl, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      redirect: 'error',
      signal,
    });
  }

  const contentType = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (!response.ok || contentType !== 'application/json') {
    throw new Error('The waitlist endpoint returned an invalid response.');
  }
  const result: unknown = await response.json();
  if (typeof result === 'object' && result !== null && 'success' in result) {
    if (result.success === true) return 'joined';
    if (result.success === false && 'message' in result && result.message === 'You are already registered!') {
      return 'duplicate';
    }
  }
  throw new Error('The waitlist endpoint did not confirm registration.');
}
