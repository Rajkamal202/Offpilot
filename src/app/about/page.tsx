import type { Metadata } from 'next';
import Link from 'next/link';
import AvailabilityGrid from '@/components/AvailabilityGrid';

export const metadata: Metadata = {
  title: 'About — OffPilot',
  description:
    'Why OffPilot exists: helping people keep the social connections they value while removing the distracting algorithmic loops they never asked for.',
};

export default function AboutPage() {
  return (
    <main id="main" className="subpage" tabIndex={-1}>
      <section className="sp-hero" aria-labelledby="about-title">
        <div>
          <p className="sp-eyebrow">Why OffPilot exists</p>
          <h1 id="about-title">
            You came for
            <br />
            <em>the people.</em>
          </h1>
          <p className="sp-lead">
            A friend&apos;s message. A shared joke. Something worth learning. You did not open social media intending to lose the next hour to short-form clips.
          </p>
          <p style={{ marginTop: '18px', fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '26px', color: 'var(--sp-accent)' }}>
            Let&apos;s make room for what you actually came for.
          </p>
        </div>

        <figure className="sp-visual-card" style={{ padding: 0 }}>
          <img
            src="/assets/pages/alpine-lake.webp"
            alt="Calm alpine lake framed by mountains and trees"
            width={1240}
            height={930}
            style={{ width: '100%', height: 'auto', borderRadius: '26px' }}
          />
          <figcaption style={{ padding: '14px 18px 18px', marginTop: 0 }}>
            There is a whole world waiting beyond the endless feed.
          </figcaption>
        </figure>
      </section>

      <section className="sp-section" id="mission" aria-labelledby="mission-title">
        <p className="sp-eyebrow">Our mission</p>
        <h2 id="mission-title">
          Staying connected shouldn&apos;t mean
          <br />
          <em>getting lost in the feed.</em>
        </h2>
        <div className="legal-prose">
          <p>
            Most people don&apos;t want to vanish from the internet or cut off friends who message them on Instagram, YouTube, or Snapchat. They just want to stop getting hijacked by endless vertical feeds engineered to maximize watch time.
          </p>
          <p>
            OffPilot is built around selective clarity: keep direct messages, search, subscriptions, and intentional posts accessible, while quietly stepping off autopilot from infinite scrolling.
          </p>
        </div>

        <div className="sp-pillars">
          <article className="sp-pillar">
            <h3>Connection has value</h3>
            <p>Friendships and creative communities deserve a place without attention-harvesting feeds in the middle.</p>
          </article>
          <article className="sp-pillar">
            <h3>Your attention is yours</h3>
            <p>Technology should help you finish what you came for — and make putting your phone down natural.</p>
          </article>
          <article className="sp-pillar">
            <h3>Coming soon across devices</h3>
            <p>OffPilot is coming soon on iOS, Android, and Chrome so you can stay intentional everywhere you check in.</p>
          </article>
        </div>

        <div className="sp-actions" style={{ marginTop: '32px' }}>
          <Link href="/product" className="hero-cta-primary">
            <span>Explore OffPilot Product</span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link href="/resources" className="hero-cta-secondary">
            <span>Read Resources</span>
          </Link>
        </div>
      </section>

      <AvailabilityGrid />
    </main>
  );
}
