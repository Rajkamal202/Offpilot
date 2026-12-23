import Link from 'next/link';
import LaunchCountdown from '@/components/LaunchCountdown';
import WaitlistEntryLink from '@/components/waitlist/WaitlistEntryLink';
import { HERO_DOODLES } from '@/data/landing-data';
import '@/styles/hero.css';

export default function HeroSection() {
  return (
    <div className="hero-story">
      <section className="hero hero--refined" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="hero-eyebrow">A little less screen. A lot more life.</p>

          <div className="hero-title-art">
            <h1 id="hero-heading">
              Your feed,
              <br />
              <span className="hero-personal">
                your way.
                <svg className="hero-pencil" viewBox="0 0 440 24" fill="none" aria-hidden="true">
                  <path d="M5 15C104 3 278 1 434 11M37 21C158 10 294 9 402 17" />
                </svg>
              </span>
            </h1>
          </div>

          <p className="hero-description">
            Keep the people. Lose the endless scroll.
            <span>Block Reels, Shorts, and distracting feeds. Your DMs stay right where they belong.</span>
          </p>

          <div className="hero-launch">
            <div className="hero-launch-action">
              <WaitlistEntryLink href="/waitlist" source="home-hero" className="hero-action-primary hero-waitlist-cta">
                Join the waitlist <span aria-hidden="true">→</span>
              </WaitlistEntryLink>
              <p>For Android and iPhone</p>
            </div>
            <LaunchCountdown />
          </div>

          <div className="hero-actions">
            <Link href="/product" className="hero-action-secondary">Explore OffPilot</Link>
            <a href="#difference" className="hero-action-secondary">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                <path d="m10 8 6 4-6 4V8Z" fill="currentColor" />
              </svg>
              See how it works
            </a>
          </div>

        </div>

        <div className="hero-base">
          <a href="#difference" aria-label="A better kind of connected. Scroll to the OffPilot product preview">
            <span className="hero-scroll-line" aria-hidden="true" />
            A better kind of connected
          </a>
        </div>

        <div className="hero-doodle-layer" aria-hidden="true">
          {HERO_DOODLES.map((doodle) => (
            <div key={doodle.className} className={doodle.className}>
              <picture>
                <img src={doodle.src} alt="" width={384} height={384} decoding="async" />
              </picture>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
