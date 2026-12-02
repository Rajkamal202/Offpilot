import Link from 'next/link';
import { PLATFORM_STATUS } from '@/data/landing-data';

export default function AvailabilityGrid({ id = 'availability' }: { id?: string }) {
  return (
    <section className="sp-section" id={id} aria-labelledby={`${id}-title`}>
      <p className="sp-eyebrow">
        <span className="status-dot" aria-hidden="true" />
        Coming Soon
      </p>
      <h2 id={`${id}-title`}>
        Your feed.
        <br />
        <em>On your terms.</em>
      </h2>
      <p className="sp-lead">
        OffPilot is coming soon across iOS, Android, and desktop on Chrome. Official store links and setup guides will appear right here at launch.
      </p>

      <div className="launch-grid" style={{ maxWidth: 'none', marginTop: '32px' }}>
        {PLATFORM_STATUS.map((item) => (
          <article key={item.id} className="launch-card">
            <div className="launch-card-top">
              <span style={{ fontSize: '12px', color: 'var(--sp-muted)', fontWeight: 600 }}>{item.platform}</span>
              <span className="launch-card-tag">{item.status}</span>
            </div>
            <h3>{item.store}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>

      <div className="sp-actions">
        <Link href="/#demo" className="hero-cta-primary">
          <span>Watch Product Demo</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/resources" className="hero-cta-secondary">
          <span>Explore Resources &amp; FAQ</span>
        </Link>
      </div>
    </section>
  );
}
