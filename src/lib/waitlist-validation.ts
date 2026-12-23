const emailPattern = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

export const invalidWaitlistEmail = 'Enter a valid email address, like you@example.com.';

export function normalizeWaitlistEmail(value: unknown) {
  if (typeof value !== 'string') return null;
  const email = value.trim();
  if (email.startsWith('=') || email.length > 254 || email.indexOf('@') > 64 || !emailPattern.test(email)) return null;
  return email.toLowerCase();
}
