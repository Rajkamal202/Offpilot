export const waitlistPlatforms = {
  android: { label: 'Android', href: '/android-waitlist' },
  ios: { label: 'iPhone', href: '/ios-waitlist' },
} as const;

export type WaitlistPlatform = keyof typeof waitlistPlatforms;

export function isWaitlistPlatform(value: unknown): value is WaitlistPlatform {
  return value === 'android' || value === 'ios';
}

export function parseWaitlistSource(value: unknown) {
  if (typeof value !== 'string') return null;
  const source = value.trim().toLowerCase();
  return /^[a-z0-9][a-z0-9 ._-]{0,63}$/.test(source) ? source : null;
}

export function waitlistSourceFromQuery({ source, utm_source }: { source?: unknown; utm_source?: unknown }) {
  return parseWaitlistSource(utm_source) ?? parseWaitlistSource(source);
}

export function withWaitlistSource(href: string, source: string | null) {
  return source ? href + '?source=' + encodeURIComponent(source) : href;
}

export function waitlistHref(platform: WaitlistPlatform, source: string | null) {
  return withWaitlistSource(waitlistPlatforms[platform].href, source);
}
