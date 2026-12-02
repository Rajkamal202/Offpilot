import type { Metadata } from 'next';
import Link from 'next/link';
import AvailabilityGrid from '@/components/AvailabilityGrid';

export const metadata: Metadata = {
  title: 'Product — OffPilot · Coming Soon',
  description:
    'Keep the good, lose the endless scroll. Explore OffPilot across iOS, Android, and the upcoming Chrome extension.',
};

export default function ProductPage() {
  return (
    <main id="main" className="subpage" tabIndex={-1}>
      <section className="sp-hero" aria-labelledby="product-title">
        <div>
          <p className="sp-eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Meet OffPilot · Coming Soon
          </p>
          <h1 id="product-title">
            Keep the good.
            <br />
            <em>Lose the scroll.</em>
          </h1>
          <p className="sp-lead">
            The DMs. The friends. The creators you actually mean to follow. OffPilot removes distracting short-video loops so your social apps stay useful on your terms.
          </p>
          <div className="sp-actions">
            <Link href="/how-it-works" className="hero-cta-primary">
              <span>See How It Works</span>
              <span aria-hidden="true">→</span>
            </Link>
            <a href="#availability" className="hero-cta-secondary">
              <span>Platform Availability</span>
            </a>
          </div>
          <p style={{ marginTop: '16px', fontSize: '13px', color: 'var(--sp-muted)' }}>
            Coming soon on iOS, Android, and Chrome.
          </p>
        </div>

        <figure className="sp-visual-card">
          <img
            className="shot-dark"
            src="/assets/original/screenshots/shots/instagram-dark-400.webp"
            alt="Instagram inside OffPilot with Reels hidden"
            width={400}
            height={600}
          />
          <img
            className="shot-light"
            src="/assets/original/screenshots/shots/instagram-light-400.webp"
            alt="Instagram inside OffPilot with Reels hidden"
            width={400}
            height={600}
          />
          <figcaption>OffPilot keeps messaging &amp; following intact without the Reels tab</figcaption>
        </figure>
      </section>

      <section className="sp-section" aria-labelledby="principles-title">
        <p className="sp-eyebrow">Intentional design</p>
        <h2 id="principles-title">
          Less getting pulled in.
          <br />
          <em>More getting what you came for.</em>
        </h2>
        <div className="sp-pillars">
          <article className="sp-pillar">
            <h3>Keep real connections</h3>
            <p>Messages, group chats, and close updates remain one tap away — never hidden behind algorithmic traps.</p>
          </article>
          <article className="sp-pillar">
            <h3>Toggle specific distractions</h3>
            <p>Turn off Reels, Shorts, Spotlight, or Explore selectively without deleting the apps you rely on.</p>
          </article>
          <article className="sp-pillar">
            <h3>Find your own balance</h3>
            <p>Every platform works differently for everyone. Adjust rules in seconds as your focus needs change.</p>
          </article>
        </div>
      </section>

      <section className="sp-section" aria-labelledby="chrome-preview-title">
        <div className="feed-switcher">
          <div>
            <p className="sp-eyebrow">Desktop · Coming Soon</p>
            <h2 id="chrome-preview-title">
              Built for focus on
              <br />
              <em>Chrome™ too.</em>
            </h2>
            <p className="sp-lead">
              The upcoming OffPilot Chrome extension brings distraction filtering, website rules, and quiet focus sessions to your laptop and desktop workflow.
            </p>
            <div className="sp-actions">
              <Link href="/#desktop" className="hero-cta-secondary">
                <span>View 3D Chrome Preview →</span>
              </Link>
            </div>
          </div>

          <figure className="sp-visual-card" style={{ padding: '18px' }}>
            <img
              className="shot-dark"
              src="/assets/brand/offpilot-browser-dark.svg"
              alt="OffPilot Chrome extension preview showing Instagram feed controls"
              style={{ width: '100%', borderRadius: '14px' }}
              width={1400}
              height={879}
            />
            <img
              className="shot-light"
              src="/assets/brand/offpilot-browser-light.svg"
              alt="OffPilot Chrome extension preview showing Instagram feed controls"
              style={{ width: '100%', borderRadius: '14px' }}
              width={1400}
              height={879}
            />
            <figcaption>OffPilot Chrome extension preview · Coming soon</figcaption>
          </figure>
        </div>
      </section>

      <AvailabilityGrid />
    </main>
  );
}
