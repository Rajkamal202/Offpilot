import Link from 'next/link';
import {
  FOOTER_COMPANY,
  FOOTER_LAUNCH,
  FOOTER_PRODUCT,
  FOOTER_RESOURCES,
} from '@/data/landing-data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-identity">
        <Link className="brand" href="/" aria-label="OffPilot home">
          <img
            className="sl-wordmark"
            src="/assets/brand/offpilot-wordmark.svg"
            alt="OffPilot"
            width={760}
            height={160}
          />
        </Link>
        <p className="footer-tagline">
          Keep your DMs, lose the endless scroll. Coming soon on iOS, Android, and Chrome.
        </p>
        <p className="footer-copy">© 2026 OffPilot. All rights reserved.</p>
        <img className="footer-mark" src="/assets/brand/offpilot-symbol.svg" alt="" aria-hidden="true" />
      </div>

      <nav className="footer-column" aria-label="Product">
        <h3>Product</h3>
        {FOOTER_PRODUCT.map((link) => (
          <Link key={link.label} href={link.href}>
            <span>{link.label}</span>
            {link.badge ? <span className="footer-link-badge">{link.badge}</span> : null}
          </Link>
        ))}
      </nav>

      <nav className="footer-column" aria-label="Resources">
        <h3>Resources</h3>
        {FOOTER_RESOURCES.map((link) => (
          <Link key={link.label} href={link.href}>
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      <nav className="footer-column" aria-label="Company">
        <h3>Company</h3>
        {FOOTER_COMPANY.map((link) => (
          <Link key={link.label} href={link.href}>
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      <nav className="footer-column" aria-label="Launch and legal">
        <h3>Availability &amp; Legal</h3>
        {FOOTER_LAUNCH.map((link) => (
          <Link key={link.label} href={link.href}>
            <span>{link.label}</span>
            {link.badge ? <span className="footer-link-badge">{link.badge}</span> : null}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
