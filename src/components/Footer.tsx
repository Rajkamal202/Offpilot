import Link from 'next/link';
import OffpilotLogo from '@/components/OffpilotLogo';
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
        <Link className="brand offpilot-lockup" href="/" aria-label="OffPilot home">
          <OffpilotLogo size={24} />
          <span>OffPilot</span>
        </Link>
        <p className="footer-tagline">
          Keep your DMs, lose the endless scroll. Coming soon on iOS, Android, and Chrome.
        </p>
        <p className="footer-copy">© 2026 OffPilot. All rights reserved.</p>
        <OffpilotLogo size={84} className="footer-mark" />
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
