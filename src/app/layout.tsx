import type { Metadata, Viewport } from 'next';
import type { CSSProperties, ReactNode } from 'react';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import OffpilotRuntime from '@/components/OffpilotRuntime';
import { websiteOrigin } from '@/lib/website-info';

import '@/styles/9a458cda-platform.css';
import '@/styles/015a758d-style.css';
import '@/styles/e1ff9d3a-blog.css';
import '@/styles/be991d32-mobile.css';
import '@/styles/b35ca8c6-hero-story.css';
import '@/styles/567f595b-lenis.css';
import '@/styles/a897cbad-research-strip.css';
import '@/styles/200a4e62-support-design.css';
import '@/styles/6f8cc521-desktop-reveal.css';
import '@/styles/72b83bc3-showcase.css';
import '@/styles/94de3898-logo-alignment.css';
import '@/styles/viewport-fit.css';
import '@/styles/00-original-assets.css';
import '@/styles/00-runtime.css';
import '@/styles/02-offpilot.css';
import '@/styles/ui-enhancements.css';
import '@/styles/site-header.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  metadataBase: new URL(websiteOrigin),
  title: 'OffPilot — Coming Soon: Block Reels & Shorts, Keep Your DMs',
  description:
    'OffPilot helps you block addictive Reels, Shorts, and Spotlight feeds while keeping DMs and real connections. Coming soon on iOS, Android, and Chrome.',
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    siteName: 'OffPilot',
    title: 'OffPilot — Coming Soon',
    description:
      'Keep the good, lose the endless scroll. Coming soon on iOS, Android, and Chrome.',
    type: 'website',
    images: ['/assets/brand/offpilot-share.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OffPilot — Coming Soon',
    description:
      'Keep the good, lose the endless scroll. Coming soon on iOS, Android, and Chrome.',
    images: ['/assets/brand/offpilot-share.png'],
  },
  icons: {
    icon: [
      { url: '/assets/brand/offpilot-favicon.svg', type: 'image/svg+xml' },
      { url: '/assets/brand/offpilot-favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/assets/brand/offpilot-favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/assets/brand/offpilot-apple-touch-icon.png', sizes: '180x180' }],
  },
};

const PRE_PAINT_SCRIPT = `(() => {
  const r = document.documentElement;
  r.classList.add('js');
  r.style.setProperty('--tc-vw', r.clientWidth / 100 + 'px');
  try {
    const saved = localStorage.getItem('offpilot-theme');
    const theme = saved === 'light' || saved === 'dark'
      ? saved
      : (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    r.dataset.theme = theme;
  } catch {}
})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className="js"
      style={{ '--header-clearance': '115px', '--tc-vw': '14.4px' } as CSSProperties}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <OffpilotRuntime />
      </body>
    </html>
  );
}
