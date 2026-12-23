import WaitlistPage, { waitlistPageMetadata, type WaitlistPageProps } from '@/components/waitlist/WaitlistPage';
import { waitlistSourceFromQuery } from '@/lib/waitlist';

export const metadata = waitlistPageMetadata('ios');

export default async function IosWaitlistPage({ searchParams }: WaitlistPageProps) {
  return <WaitlistPage platform="ios" source={waitlistSourceFromQuery(await searchParams)} />;
}
