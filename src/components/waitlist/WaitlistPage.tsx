import Link from 'next/link';

import { launchDateLabel, launchDateTime } from '@/lib/launch';
import { waitlistHref, waitlistPlatforms, type WaitlistPlatform } from '@/lib/waitlist';
import { publicPageMetadata } from '@/lib/website-info';

import WaitlistForm from './WaitlistForm';
import styles from './waitlist.module.css';

const platforms = ['android', 'ios'] as const;
const shareImage = '/assets/brand/offpilot-share.png';

export type WaitlistPageProps = {
  searchParams: Promise<{ source?: string | string[]; utm_source?: string | string[] }>;
};

export function waitlistPageMetadata(platform?: WaitlistPlatform) {
  const title = platform === 'ios'
    ? 'OffPilot for iPhone — Join the iOS Waitlist'
    : platform === 'android'
      ? 'OffPilot for Android — Join the Android Waitlist'
      : 'Join the OffPilot Waitlist — Android and iPhone';
  const path = platform ? waitlistPlatforms[platform].href : '/waitlist';
  const description = `Join the OffPilot waitlist for ${platform ? waitlistPlatforms[platform].label : 'Android or iPhone'} and hear about the ${launchDateLabel} launch.`;
  const metadata = publicPageMetadata(path, title, description);

  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, images: [shareImage] },
    twitter: { ...metadata.twitter, card: 'summary_large_image' as const, images: [shareImage] },
  };
}

function DevicePreview({ platform }: { platform: WaitlistPlatform }) {
  const prefix = platform === 'android' ? 'home-android' : 'home';
  const alt = `OffPilot interface preview for ${waitlistPlatforms[platform].label}`;
  return (
    <div className={styles.device} data-platform={platform}>
      {(['dark', 'light'] as const).map((theme) => (
        <img
          key={theme}
          className={`shot-${theme}`}
          src={`/assets/original/screenshots/shots/${prefix}-${theme}.webp`}
          alt={alt}
          width={1024}
          height={1536}
        />
      ))}
    </div>
  );
}

export default function WaitlistPage({ platform, source }: { platform?: WaitlistPlatform; source: string | null }) {
  return (
    <main id="main" className={`subpage ${styles.page}`} tabIndex={-1}>
      <section className={styles.hero} aria-labelledby="waitlist-title">
        <div className={styles.content}>
          <p className={`sp-eyebrow ${styles.eyebrow}`}>
            <span className="status-dot" aria-hidden="true" />
            Launch date <time dateTime={launchDateTime}>{launchDateLabel}</time>
          </p>
          <h1 id="waitlist-title" className={styles.title}>
            Be first in line.{' '}
            <em>OffPilot for {platform ? waitlistPlatforms[platform].label : 'your phone'}.</em>
          </h1>
          <p className={`sp-lead ${styles.lead}`}>
            Keep the people. Lose the endless scroll. Join the waitlist and we’ll email you when OffPilot launches.
          </p>
          <nav className={`${styles.platforms} ${platform ? '' : styles.platformChooser}`} aria-label="Waitlist platform">
            {platforms.map((option) => (
              <Link
                key={option}
                href={waitlistHref(option, source)}
                aria-current={option === platform ? 'page' : undefined}
              >
                {waitlistPlatforms[option].label}
                {!platform && <span aria-hidden="true">→</span>}
              </Link>
            ))}
          </nav>
          {platform && <WaitlistForm key={platform} platform={platform} source={source} />}
        </div>

        <figure className={`sp-visual-card ${styles.preview} ${platform ? '' : styles.previewPair}`}>
          {platform
            ? <DevicePreview platform={platform} />
            : platforms.map((option) => <DevicePreview key={option} platform={option} />)}
        </figure>
      </section>
    </main>
  );
}
