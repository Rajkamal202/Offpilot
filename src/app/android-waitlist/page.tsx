import WaitlistPage, { waitlistPageMetadata, type WaitlistPageProps } from '@/components/waitlist/WaitlistPage';
import { waitlistSourceFromQuery } from '@/lib/waitlist';

export const metadata = waitlistPageMetadata('android');

export default async function AndroidWaitlistPage({ searchParams }: WaitlistPageProps) {
  return <WaitlistPage platform="android" source={waitlistSourceFromQuery(await searchParams)} />;
}
