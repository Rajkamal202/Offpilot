import type { Metadata } from 'next';
import Link from 'next/link';
import InteractiveFeedPreview from '@/components/InteractiveFeedPreview';
import AvailabilityGrid from '@/components/AvailabilityGrid';

export const metadata: Metadata = {
  title: 'How It Works — OffPilot · Coming Soon',
  description:
    'See how OffPilot removes Reels, Shorts, and Spotlight in three simple steps while preserving DMs and subscriptions.',
};

export default function HowItWorksPage() {
  return (
    <main id="main" className="subpage" tabIndex={-1}>
      <section className="sp-hero sp-hero--single" aria-labelledby="hiw-title">
        <div>
          <p className="sp-eyebrow">How it works</p>
          <h1 id="hiw-title">
            Open with a purpose.
            <br />
            <em>Leave with your time.</em>
          </h1>
          <p className="sp-lead">
            OffPilot separates intentional social connection from endless algorithmic feeds — giving you simple per-app switches before the scroll even begins.
          </p>
          <div className="sp-actions">
            <Link href="/#demo" className="hero-cta-primary">
              <span>Watch Video Walkthrough</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/resources#screen-time" className="hero-cta-secondary">
              <span>Screen-Time Calculator</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sp-section" aria-labelledby="interactive-preview-heading">
        <p className="sp-eyebrow">Interactive preview</p>
        <h2 id="interactive-preview-heading">
          Compare each app
          <br />
          <em>without the distractions.</em>
        </h2>
        <InteractiveFeedPreview />
      </section>

      <section className="sp-section" aria-labelledby="steps-title">
        <p className="sp-eyebrow">Three steps</p>
        <h2 id="steps-title">
          Simple controls.
          <br />
          <em>Immediate quiet.</em>
        </h2>
        <div className="sp-pillars">
          <article className="sp-pillar">
            <h3>1. Pick your apps</h3>
            <p>Choose the platforms where short-video feeds steal your time — from Instagram and YouTube to Snapchat.</p>
          </article>
          <article className="sp-pillar">
            <h3>2. Toggle off the feed</h3>
            <p>Disable Reels, Shorts, Spotlight, or Explore tabs while leaving DMs, profiles, and search open.</p>
          </article>
          <article className="sp-pillar">
            <h3>3. Get back to life</h3>
            <p>Reply to friends, find what you needed, and naturally put the phone down without the dopamine trap.</p>
          </article>
        </div>
      </section>

      <section className="sp-section" aria-labelledby="walkthrough-card-title">
        <div className="feed-switcher">
          <div>
            <p className="sp-eyebrow">Walkthrough</p>
            <h2 id="walkthrough-card-title">
              See the switch
              <br />
              <em>in motion.</em>
            </h2>
            <p className="sp-lead">
              Preview how OffPilot turns off Reels, Suggestions, Shorts, Spotlight, and feed surfaces cleanly across supported apps.
            </p>
          </div>

          <figure className="sp-visual-card" style={{ padding: '18px' }}>
            <video
              controls
              playsInline
              preload="metadata"
              poster="/assets/original/video/video/demo-poster.jpg"
              style={{ width: 'min(100%, 280px)', borderRadius: '18px', display: 'block' }}
              aria-label="OffPilot app walkthrough video"
            >
              <source src="/assets/original/video/video/demo.webm" type="video/webm" />
              <source src="/assets/original/video/video/demo.mp4" type="video/mp4" />
            </video>
            <figcaption>OffPilot walkthrough · Coming soon on iOS &amp; Android</figcaption>
          </figure>
        </div>
      </section>

      <AvailabilityGrid />
    </main>
  );
}
