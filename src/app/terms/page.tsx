import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service — OffPilot',
  description: 'Terms governing previews and upcoming releases of OffPilot.',
};

export default function TermsPage() {
  return (
    <main id="main" className="subpage" tabIndex={-1}>
      <section className="sp-hero sp-hero--single" aria-labelledby="terms-title">
        <div>
          <p className="sp-eyebrow">Legal · OffPilot</p>
          <h1 id="terms-title">
            Terms of <em>Service.</em>
          </h1>
          <p className="sp-lead">
            Information about using this pre-launch OffPilot preview website prior to public store availability.
          </p>
        </div>
      </section>

      <section className="sp-section">
        <div className="legal-prose" style={{ marginTop: 0 }}>
          <h2>Pre-Launch Preview Status</h2>
          <p>
            OffPilot is coming soon on iOS, Android, and Chrome. Visuals, interactive previews, and release notes on this website demonstrate the intended product experience and remain subject to minor adjustments at store launch.
          </p>

          <h2>Third-Party Platform Trademarks</h2>
          <p>
            Instagram™, YouTube™, Snapchat™, Chrome™, Apple App Store®, and Google Play™ are trademarks of their respective owners. OffPilot is an independent tool designed to help users customize their viewing experience.
          </p>
        </div>

        <div className="sp-actions" style={{ marginTop: '32px' }}>
          <Link href="/" className="hero-cta-secondary">
            <span>← Back to Home</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
