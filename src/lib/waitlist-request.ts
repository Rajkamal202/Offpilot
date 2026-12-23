import 'server-only';

import { isIP } from 'node:net';
import { type NextRequest, NextResponse } from 'next/server';

import { createRateLimiter } from '@/lib/rate-limit';
import { isWaitlistPlatform, parseWaitlistSource, type WaitlistPlatform } from '@/lib/waitlist';
import { registerWaitlistEmail } from '@/lib/waitlist-apps-script';
import { invalidWaitlistEmail, normalizeWaitlistEmail } from '@/lib/waitlist-validation';
import { websiteOrigin } from '@/lib/website-info';

const maxBodyBytes = 2048;
const rateLimit = createRateLimiter();

function json(body: object, status: number, headers: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { ...headers, 'Cache-Control': 'no-store' } });
}

function acceptsOrigin(request: NextRequest) {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  if (origin === websiteOrigin) return true;
  if (process.env.VERCEL === '1') {
    return [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL]
      .some((host) => host && origin === 'https://' + host);
  }
  const host = request.headers.get('host') ?? '';
  return /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) && origin === 'http://' + host;
}

export async function handleWaitlistSignup(request: NextRequest, legacyPlatform?: WaitlistPlatform) {
  if (!acceptsOrigin(request)) {
    return json({ error: 'Open the OffPilot waitlist page and try again.' }, 403);
  }

  const forwarded = process.env.VERCEL === '1' ? request.headers.get('x-vercel-forwarded-for') ?? '' : '';
  const retryAfter = rateLimit(isIP(forwarded) ? forwarded : 'local', 10, 60);
  if (retryAfter) {
    return json({ error: 'Too many attempts. Please wait a minute and try again.' }, 429, {
      'Retry-After': String(retryAfter),
    });
  }

  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return json({ error: 'Send the request as JSON.' }, 415);
  }
  const reader = request.body?.getReader();
  if (!reader) return json({ error: invalidWaitlistEmail }, 400);

  const chunks: Uint8Array[] = [];
  let bytes = 0;
  let body: unknown;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel().catch(() => {});
        return json({ error: 'The request is too large.' }, 413);
      }
      chunks.push(value);
    }
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return json({ error: 'The request was invalid.' }, 400);
  }

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return json({ error: 'The request was invalid.' }, 400);
  }
  const { email: rawEmail, platform: rawPlatform, source, website } = body as Record<string, unknown>;
  if (website !== undefined && website !== '') {
    return json({ error: 'We couldn’t submit this request. Please reload the page and try again.' }, 400);
  }
  const email = normalizeWaitlistEmail(rawEmail);
  if (!email) return json({ error: invalidWaitlistEmail, field: 'email' }, 400);
  const platform = legacyPlatform ?? rawPlatform;
  if (!isWaitlistPlatform(platform)) return json({ error: 'Choose Android or iPhone to join the waitlist.' }, 400);

  try {
    const status = await registerWaitlistEmail(email, platform, parseWaitlistSource(source));
    return json({ status }, status === 'joined' ? 201 : 409);
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'TimeoutError';
    console.error(timedOut ? 'OffPilot waitlist request timed out.' : 'OffPilot waitlist provider request failed.');
    return json({ error: 'We couldn’t confirm your registration. Please try again in a moment.' }, timedOut ? 504 : 503);
  }
}
