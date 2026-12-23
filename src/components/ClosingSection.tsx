import Link from 'next/link';
import StoreBadges from '@/components/StoreBadges';
import WaitlistEntryLink from '@/components/waitlist/WaitlistEntryLink';
import { PLATFORM_STATUS } from '@/data/landing-data';
import { launchDateLabel, launchDateTime } from '@/lib/launch';
import { isWaitlistPlatform, waitlistPlatforms } from '@/lib/waitlist';

export default function ClosingSection() {
  return (
    <section className="closing section connection-finale" id="coming-soon" aria-labelledby="coming-soon-heading">
      <div className="finale-globe">
        <img
          src="/assets/original/illustrations/crayon-globe-768.webp"
          alt="A hand-drawn globe representing connection"
          width={768}
          height={768}
          loading="lazy"
          decoding="async"
          style={{ transform: 'none' }}
        />
        <span className="landing-ring" aria-hidden="true" />
      </div>

      <div className="coming-soon-pill" style={{ marginBottom: '20px' }}>
        <span className="status-dot" aria-hidden="true" />
        <span>Coming Soon</span>
      </div>

      <h2 id="coming-soon-heading">
        Less scrolling.
        <br />
        <span className="silver">More of your world.</span>
      </h2>

      <p className="closing-lead">
        OffPilot launches on Android and iPhone on <time dateTime={launchDateTime}>{launchDateLabel}</time>.
        OffPilot for Chrome is also coming soon.
      </p>

      <StoreBadges className="closing-store-badges" />

      <div className="launch-grid" aria-label="Upcoming platform releases">
        {PLATFORM_STATUS.map((item) => (
          <article key={item.id} className="launch-card">
            <div className="launch-card-top">
              <span style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>{item.platform}</span>
              <span className="launch-card-tag">{item.status}</span>
            </div>
            <h3>{item.store}</h3>
            <p>{item.detail}</p>
            {isWaitlistPlatform(item.id) && (
              <WaitlistEntryLink className="launch-card-waitlist" href={waitlistPlatforms[item.id].href} source="home-launch">
                Join the {waitlistPlatforms[item.id].label} waitlist <span aria-hidden="true">→</span>
              </WaitlistEntryLink>
            )}
          </article>
        ))}
      </div>

      <div className="hero-cta-row" style={{ marginTop: '34px' }}>
        <Link href="/product" className="hero-cta-primary">
          <span>Meet OffPilot</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/resources#screen-time" className="hero-cta-secondary">
          <span>Screen-Time Calculator</span>
        </Link>
      </div>
    </section>
  );
}
