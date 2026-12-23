import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import WaitlistPage, { waitlistPageMetadata, type WaitlistPageProps } from '@/components/waitlist/WaitlistPage';
import { waitlistHref, waitlistSourceFromQuery } from '@/lib/waitlist';

export const metadata = waitlistPageMetadata();

export default async function LaunchWaitlistPage({ searchParams }: WaitlistPageProps) {
  const source = waitlistSourceFromQuery(await searchParams);
  const agent = (await headers()).get('user-agent') ?? '';
  if (/\bAndroid\b/i.test(agent)) redirect(waitlistHref('android', source));
  if (/\b(?:iPhone|iPad|iPod)\b/i.test(agent)) redirect(waitlistHref('ios', source));

  return <WaitlistPage source={source} />;
}
