import { createHash } from 'node:crypto';
import { isIP } from 'node:net';
import { type NextRequest, NextResponse } from 'next/server';

import {
  DeletionError, deleteVerifiedAccount, deletionSettings, newIntent, openSession,
  requestLifetime, signSession, verificationLifetime, verificationRateKey, verifyGoogle, verifyPassword,
} from '@/lib/account-deletion';
import { createRateLimiter } from '@/lib/rate-limit';
import { websiteOrigin } from '@/lib/website-info';

export const runtime = 'nodejs';

const cookieName = 'offpilot_deletion';
const maxBodySize = 16_384;
const rateLimit = createRateLimiter();

function json(body: object, status = 200, headers: Record<string, string> = {}) {
  return NextResponse.json(body, {
    status,
    headers: { ...headers, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' },
  });
}

function limitResponse(seconds: number) {
  return json(
    { error: 'Too many attempts. Please wait a few minutes before trying again.' },
    429,
    { 'Retry-After': String(seconds) },
  );
}

async function readBody(request: NextRequest): Promise<Record<string, unknown>> {
  const contentType = request.headers.get('content-type')?.split(';')[0].trim();
  if (contentType !== 'application/json') throw new DeletionError(415, 'Send the request as JSON.');
  const reader = request.body?.getReader();
  if (!reader) throw new DeletionError(400, 'The request was empty.');

  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBodySize) {
      await reader.cancel().catch(() => {});
      throw new DeletionError(413, 'The request is too large.');
    }
    chunks.push(value);
  }

  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (body && typeof body === 'object' && !Array.isArray(body)) return body;
  } catch {
    // Deliberately use the same validation message for malformed JSON and non-object bodies.
  }
  throw new DeletionError(400, 'The request was invalid.');
}

function parseEmail(value: unknown) {
  const email = typeof value === 'string' ? value.trim() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(email)) {
    throw new DeletionError(400, 'Enter the email address registered with OffPilot.');
  }
  return email;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  // NextURL normalizes 127.0.0.1 to localhost. Compare the browser origin with the incoming host.
  const host = request.headers.get('host') ?? '';
  const loopback = process.env.VERCEL !== '1' && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) &&
    origin === 'http://' + host;
  if (!origin || (origin !== websiteOrigin && !loopback)) {
    return json({ error: 'Open the OffPilot deletion page and try again.' }, 403);
  }

  const forwarded = process.env.VERCEL === '1' ? request.headers.get('x-vercel-forwarded-for') ?? '' : '';
  const address = isIP(forwarded) ? forwarded : 'local';
  const ip = createHash('sha256').update(address).digest('base64url');
  const generalLimit = rateLimit('request:' + ip, 30, 60);
  if (generalLimit) return limitResponse(generalLimit);

  const sessionExpired = () => json({
    error: 'Your deletion session expired. Start a new request to continue.',
    restart: true,
  }, 401);

  function withCookie(body: object, value: string, maxAge: number) {
    const response = json(body);
    response.cookies.set(cookieName, value, {
      httpOnly: true,
      sameSite: 'strict',
      secure: origin?.startsWith('https:'),
      path: '/api/account-deletion',
      maxAge,
    });
    return response;
  }

  try {
    const body = await readBody(request);
    if (body.action === 'start') {
      const email = parseEmail(body.email);
      if (body.confirmed !== true) throw new DeletionError(400, 'Confirm that you understand the account deletion is permanent.');

      const settings = deletionSettings();
      const intent = newIntent(settings, email);
      return withCookie(
        { status: 'received', googleClientId: settings.googleClientId, nonce: intent.nonce },
        signSession(settings, intent),
        requestLifetime,
      );
    }

    if (body.action !== 'password' && body.action !== 'google' && body.action !== 'delete') {
      throw new DeletionError(400, 'The requested action was invalid.');
    }
    const settings = deletionSettings();
    const session = openSession(settings, request.cookies.get(cookieName)?.value);
    if (body.action === 'delete') {
      if (session?.step !== 'verified') return sessionExpired();
      await deleteVerifiedAccount(settings, session);
      return withCookie({ status: 'deleted' }, '', 0);
    }

    if (session?.step !== 'intent') return sessionExpired();
    const verificationLimit = rateLimit('verify:' + verificationRateKey(settings, ip, session), 5, 300);
    if (verificationLimit) return limitResponse(verificationLimit);

    const proof = body.action === 'password'
      ? await verifyPassword(settings, session, parseEmail(body.email), readCredential(body.password, 4096))
      : await verifyGoogle(settings, session, readCredential(body.credential, 8192));

    return withCookie({ status: 'verified' }, signSession(settings, proof), verificationLifetime);
  } catch (error) {
    if (error instanceof DeletionError) return json({ error: error.message }, error.status);
    // SDK exception messages may contain identifiers or credential details.
    console.error('OffPilot account deletion provider request failed.');
    return json({ error: 'We couldn’t complete this step. Please try again or contact OffPilot for assistance.' }, 503);
  }
}

function readCredential(value: unknown, maxLength: number) {
  if (typeof value !== 'string' || !value.length || value.length > maxLength) {
    throw new DeletionError(400, 'Enter your sign-in credentials to continue.');
  }
  return value;
}
