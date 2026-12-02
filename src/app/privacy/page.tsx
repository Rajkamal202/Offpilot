import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — OffPilot',
  description: 'OffPilot privacy principles and pre-launch website data handling.',
};

export default function PrivacyPage() {
  return (
    <main id="main" className="subpage" tabIndex={-1}>
      <section className="sp-hero sp-hero--single" aria-labelledby="privacy-title">
        <div>
          <p className="sp-eyebrow">Legal · OffPilot</p>
          <h1 id="privacy-title">
            Privacy <em>Policy.</em>
          </h1>
          <p className="sp-lead">
            OffPilot is designed to give you back your time without monetizing your attention or browsing activity.
          </p>
        </div>
      </section>

      <section className="sp-section">
        <div className="legal-prose" style={{ marginTop: 0 }}>
          <h2>Pre-Launch Website</h2>
          <p>
            This preview website does not sell personal data or run third-party behavioral advertising trackers. Theme preferences (light or dark mode) are stored strictly in your browser&apos;s local storage so the interface remembers your visual setting.
          </p>

          <h2>On-Device Filtering Philosophy</h2>
          <p>
            When OffPilot launches on iOS, Android, and Chrome, feed controls are architected around keeping your filtering rules local to your device so you stay in control of your experience.
          </p>

          <h2>Questions</h2>
          <p>
            Full platform-specific disclosures will accompany our App Store, Google Play, and Chrome Web Store release pages at launch.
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
