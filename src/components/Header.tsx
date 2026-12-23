'use client';

import Link from 'next/link';
import OffpilotLogo from '@/components/OffpilotLogo';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '@/data/landing-data';

function LaunchLink({ inMenu = false, onNavigate }: { inMenu?: boolean; onNavigate: () => void }) {
  return (
    <Link
      href="/#coming-soon"
      className={`site-header__launch site-header__launch--${inMenu ? 'mobile' : 'desktop'}`}
      onNavigate={onNavigate}
    >
      <span>
        Coming soon
        {inMenu && <small>iOS, Android &amp; Chrome</small>}
      </span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </svg>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia('(min-width: 881px)');
    const dismiss = () => setMenuOpen(false);
    const handleOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) dismiss();
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      dismiss();
      toggleRef.current?.focus();
    };

    document.addEventListener('pointerdown', handleOutsidePress);
    document.addEventListener('keydown', handleEscape);
    window.addEventListener('popstate', dismiss);
    desktop.addEventListener('change', dismiss);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePress);
      document.removeEventListener('keydown', handleEscape);
      window.removeEventListener('popstate', dismiss);
      desktop.removeEventListener('change', dismiss);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === pathname || (href !== '/' && !href.includes('#') && pathname.startsWith(`${href}/`));

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-menu-open={menuOpen}
      onBlur={(event) => {
        if (menuOpen && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
    >
      <Link href="/" className="site-header__brand" aria-label="OffPilot home" onNavigate={closeMenu}>
        <OffpilotLogo size={38} />
        <span>OffPilot</span>
      </Link>

      <button
        ref={toggleRef}
        className="site-header__menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="header-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span>Menu</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 9h16" />
          <path d="M4 15h16" />
        </svg>
      </button>

      <nav className="site-header__nav" id="header-navigation" aria-label="Main navigation" data-lenis-prevent>
        {NAV_ITEMS.map(({ href, label }) => (
          <Link
            key={href}
            className="site-header__link"
            href={href}
            aria-current={isActive(href) ? 'page' : undefined}
            onNavigate={closeMenu}
          >
            <span>{label}</span>
            <svg className="site-header__chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </Link>
        ))}
        <LaunchLink inMenu onNavigate={closeMenu} />
      </nav>

      <div className="site-header__actions">
        <LaunchLink onNavigate={closeMenu} />
        <button
          className="site-header__theme"
          id="theme-toggle"
          type="button"
          role="switch"
          aria-checked="true"
          aria-label="Toggle color theme"
          title="Switch to dark mode"
        >
          <svg className="site-header__moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 15.3A8.5 8.5 0 0 1 8.7 4 8.5 8.5 0 1 0 20 15.3Z" />
          </svg>
          <svg className="site-header__sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6 5 19" />
          </svg>
        </button>
      </div>
    </header>
  );
}
