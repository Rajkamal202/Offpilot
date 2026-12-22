import 'server-only';

import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth, type UserRecord } from 'firebase-admin/auth';
import { OAuth2Client } from 'google-auth-library';

const adminAppName = 'offpilot-account-deletion';
const google = new OAuth2Client();

export const requestLifetime = 15 * 60;
export const verificationLifetime = 5 * 60;

export class DeletionError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
  }
}

const verificationError = () => new DeletionError(
  401, 'We couldn’t verify this account. Check the email and use your original OffPilot sign-in method.',
);
const secondFactorError = () => new DeletionError(
  403, 'This account requires additional verification. Contact OffPilot for help completing deletion.',
);

type Intent = { step: 'intent'; emailHash: string; nonce: string; expires: number };
type Verified = { step: 'verified'; emailHash: string; uid: string; accountState: string; expires: number };
type Session = Intent | Verified;

export function deletionSettings() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const apiKey = process.env.FIREBASE_WEB_API_KEY;
  const googleClientId = process.env.OFFPILOT_GOOGLE_CLIENT_ID;
  const secret = process.env.OFFPILOT_DELETION_SECRET;
  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  const emulator = process.env.FIREBASE_AUTH_EMULATOR_HOST;
  const authOnly = process.env.OFFPILOT_ACCOUNT_DATA_SCOPE === 'firebase-auth-only';
  // This implementation removes Firebase Authentication records. Keep it off when other account stores may be in use.
  if (
    !projectId || !apiKey || !googleClientId?.endsWith('.apps.googleusercontent.com') ||
    !secret || Buffer.byteLength(secret) < 32 || (!emulator && (!serviceAccountJson || !authOnly)) ||
    (emulator && (process.env.VERCEL === '1' || !projectId.startsWith('demo-') || !/^(127\.0\.0\.1|localhost):\d+$/.test(emulator)))
  ) {
    throw new DeletionError(503, 'Online account deletion is temporarily unavailable. Please use the Contact page for assistance.');
  }
  return { projectId, apiKey, googleClientId, secret, serviceAccountJson, emulator };
}

type Settings = ReturnType<typeof deletionSettings>;

function adminAuth(settings: Settings) {
  const current = getApps().find((app) => app.name === adminAppName);
  if (current) return getAuth(current);
  if (settings.emulator) return getAuth(initializeApp({ projectId: settings.projectId }, adminAppName));

  const { project_id, client_email, private_key } = JSON.parse(settings.serviceAccountJson ?? '');
  if (project_id !== settings.projectId || typeof client_email !== 'string' || typeof private_key !== 'string') {
    throw new Error('Firebase service account configuration is invalid.');
  }
  return getAuth(initializeApp({
    projectId: settings.projectId,
    credential: cert({ projectId: project_id, clientEmail: client_email, privateKey: private_key }),
  }, adminAppName));
}

function digest(secret: string, purpose: string, value: string) {
  return createHmac('sha256', secret).update(purpose).update('\0').update(value).digest('base64url');
}

function emailHash(settings: Settings, email: string) {
  return digest(settings.secret, 'offpilot-deletion-email', email.trim().toLowerCase());
}

export function newIntent(settings: Settings, email: string): Intent {
  return {
    step: 'intent',
    emailHash: emailHash(settings, email),
    nonce: randomBytes(32).toString('base64url'),
    expires: Date.now() + requestLifetime * 1000,
  };
}

export function signSession(settings: Settings, session: Session) {
  const body = Buffer.from(JSON.stringify(session)).toString('base64url');
  return body + '.' + digest(settings.secret, 'offpilot-deletion-session:' + settings.projectId, body);
}

export function openSession(settings: Settings, value: string | undefined): Session | undefined {
  if (!value || value.length > 2048) return;
  const [body, signature, extra] = value.split('.');
  if (!body || !signature || extra !== undefined || !/^[a-zA-Z0-9_-]{43}$/.test(signature)) return;
  const expected = digest(settings.secret, 'offpilot-deletion-session:' + settings.projectId, body);
  if (!timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return;

  // The payload was minted by this server and authenticated before parsing.
  const session: Session = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
  if (session.expires > Date.now()) return session;
}

function checkAccount(settings: Settings, expectedEmail: string, user: UserRecord) {
  if (user.disabled || !user.email || emailHash(settings, user.email) !== expectedEmail) {
    throw verificationError();
  }
  if (user.providerData.some(({ providerId }) => providerId === 'apple.com')) {
    throw new DeletionError(403, 'For an account linked to Apple, use Delete Account in the OffPilot iOS app or contact OffPilot for help.');
  }
  if (user.multiFactor?.enrolledFactors.length) throw secondFactorError();
}

function accountState(settings: Settings, user: UserRecord) {
  const providerLinks = user.providerData.map(({ providerId, uid }) => JSON.stringify([providerId, uid])).sort();
  const state = JSON.stringify([user.metadata.creationTime, user.tokensValidAfterTime, providerLinks]);
  return digest(settings.secret, 'offpilot-firebase-account-state', state);
}

function verified(settings: Settings, intent: Intent, user: UserRecord): Verified {
  checkAccount(settings, intent.emailHash, user);
  return {
    step: 'verified',
    emailHash: intent.emailHash,
    uid: user.uid,
    accountState: accountState(settings, user),
    expires: Date.now() + verificationLifetime * 1000,
  };
}

function hasErrorCode(error: unknown, ...codes: string[]) {
  return typeof error === 'object' && error !== null && 'code' in error && codes.includes(String(error.code));
}

export async function verifyPassword(settings: Settings, intent: Intent, email: string, password: string) {
  if (emailHash(settings, email) !== intent.emailHash) throw verificationError();

  const host = settings.emulator
    ? 'http://' + settings.emulator + '/identitytoolkit.googleapis.com'
    : 'https://identitytoolkit.googleapis.com';
  const url = new URL(host + '/v1/accounts:signInWithPassword');
  url.searchParams.set('key', settings.apiKey);
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  });
  const data = await response.json();
  if (!response.ok || typeof data.idToken !== 'string') {
    const code = data.error?.message;
    if (response.status === 429 || code === 'TOO_MANY_ATTEMPTS_TRY_LATER') {
      throw new DeletionError(429, 'Too many attempts. Please wait a few minutes before trying again.');
    }
    if (typeof data.mfaPendingCredential === 'string') throw secondFactorError();
    if (['EMAIL_NOT_FOUND', 'INVALID_PASSWORD', 'INVALID_LOGIN_CREDENTIALS', 'USER_DISABLED'].includes(code)) {
      throw verificationError();
    }
    throw new Error('Firebase password verification failed.');
  }

  const auth = adminAuth(settings);
  try {
    const token = await auth.verifyIdToken(data.idToken, true);
    if (token.firebase.sign_in_provider !== 'password' || Date.now() / 1000 - token.auth_time > 120) {
      throw verificationError();
    }
    return verified(settings, intent, await auth.getUser(token.uid));
  } catch (error) {
    if (hasErrorCode(error, 'auth/user-not-found', 'auth/user-disabled', 'auth/id-token-revoked', 'auth/id-token-expired')) {
      throw verificationError();
    }
    throw error;
  }
}

export async function verifyGoogle(settings: Settings, intent: Intent, credential: string) {
  const ticket = await google.verifyIdToken({
    idToken: credential,
    audience: settings.googleClientId,
  }).catch(() => { throw verificationError(); });
  const payload = ticket.getPayload();
  if (
    !payload?.email_verified || !payload.email || !payload.sub ||
    (payload as { nonce?: string }).nonce !== intent.nonce
  ) {
    throw verificationError();
  }

  try {
    // The Google subject must already be linked to this Firebase account. This never creates an account.
    const user = await adminAuth(settings).getUserByProviderUid('google.com', payload.sub);
    return verified(settings, intent, user);
  } catch (error) {
    if (hasErrorCode(error, 'auth/user-not-found')) throw verificationError();
    throw error;
  }
}

export async function deleteVerifiedAccount(settings: Settings, proof: Verified) {
  const auth = adminAuth(settings);
  try {
    const user = await auth.getUser(proof.uid);
    checkAccount(settings, proof.emailHash, user);
    if (accountState(settings, user) !== proof.accountState) throw verificationError();

    // Live self-service requires an explicit confirmation that Firebase Auth is the only account store.
    // If one is introduced, add retryable cleanup before removing the authentication record.
    await auth.deleteUser(proof.uid);
  } catch (error) {
    // Concurrent calls or a retry after a lost response may find the verified account already removed.
    if (!hasErrorCode(error, 'auth/user-not-found')) throw error;
  }
}

const attempts = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit: number, duration: number): number {
  const now = Date.now();
  const bucket = attempts.get(key);
  if (bucket && bucket.resetAt > now) {
    if (bucket.count >= limit) return Math.ceil((bucket.resetAt - now) / 1000);
    bucket.count++;
    return 0;
  }

  if (attempts.size >= 2048) {
    for (const [id, entry] of attempts) {
      if (entry.resetAt <= now) attempts.delete(id);
    }
    // Keep bounded memory and reject bursts from rotating addresses at capacity.
    if (attempts.size >= 2048) return 60;
  }

  attempts.set(key, { count: 1, resetAt: now + duration * 1000 });
  return 0;
}

export function verificationRateKey(settings: Settings, ip: string, intent: Intent) {
  return digest(settings.secret, 'offpilot-verification-rate', ip + ':' + intent.emailHash);
}
