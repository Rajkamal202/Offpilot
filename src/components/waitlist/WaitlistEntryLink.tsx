'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, type ReactNode } from 'react';

import { waitlistSourceFromQuery, withWaitlistSource } from '@/lib/waitlist';

type Props = { href: string; source: string; className: string; children: ReactNode };

function CampaignLink({ href, source, className, children }: Props) {
  const params = useSearchParams();
  const campaign = waitlistSourceFromQuery({
    source: params.get('source'),
    utm_source: params.get('utm_source'),
  });
  return <Link href={withWaitlistSource(href, campaign ?? source)} className={className}>{children}</Link>;
}

export default function WaitlistEntryLink(props: Props) {
  const fallback = (
    <Link href={withWaitlistSource(props.href, props.source)} className={props.className}>
      {props.children}
    </Link>
  );
  return <Suspense fallback={fallback}><CampaignLink {...props} /></Suspense>;
}
