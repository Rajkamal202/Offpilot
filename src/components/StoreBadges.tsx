import { useId } from 'react';

interface StoreBadgesProps {
  className?: string;
}

export default function StoreBadges({ className = '' }: StoreBadgesProps) {
  const clipId = useId();

  return (
    <div
      className={`hero-store-badges ${className}`.trim()}
      role="group"
      aria-label="App Store and Google Play — Coming Soon"
    >
      <div className="hero-store-card hero-store-card--apple" aria-label="Coming Soon on App Store">
        <span className="hero-store-icon" aria-hidden="true">
          <svg width="26" height="31" viewBox="0 0 24 28" fill="currentColor">
            <path d="M19.86 14.84c-.03-3.13 2.55-4.64 2.67-4.71-1.46-2.13-3.73-2.42-4.53-2.46-1.91-.2-3.76 1.14-4.74 1.14-.99 0-2.5-1.12-4.12-1.09-2.1.03-4.05 1.24-5.13 3.13-2.21 3.83-.56 9.48 1.56 12.58 1.05 1.52 2.29 3.22 3.92 3.16 1.58-.06 2.18-1.01 4.09-1.01 1.9 0 2.45 1.01 4.11.98 1.71-.03 2.78-1.53 3.81-3.06 1.22-1.76 1.71-3.48 1.74-3.57-.04-.02-3.35-1.29-3.38-5.1ZM16.77 5.71c.85-1.05 1.43-2.49 1.27-3.95-1.23.05-2.74.83-3.62 1.86-.78.9-1.47 2.38-1.29 3.79 1.38.11 2.78-.68 3.64-1.7Z" />
          </svg>
        </span>
        <span className="hero-store-text">
          <span className="hero-store-eyebrow hero-store-eyebrow--apple">Coming Soon on</span>
          <span className="hero-store-name">App Store</span>
        </span>
      </div>

      <div className="hero-store-card hero-store-card--play" aria-label="Coming Soon on Google Play">
        <span className="hero-store-icon" aria-hidden="true">
          <svg width="25" height="27" viewBox="0 0 24 26">
            <defs>
              <clipPath id={clipId}>
                <path d="M2.2 3.1C2.2 1.5 3.9.55 5.3 1.36L20.8 10.3C22.2 11.1 22.2 13.1 20.8 13.9L5.3 22.84C3.9 23.65 2.2 22.7 2.2 21.1Z" />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
              <polygon points="0,0 13.2,12.1 0,25" fill="#29B6F6" stroke="#29B6F6" strokeWidth="0.4" />
              <polygon points="0,0 18.5,0 16.5,9.3 13.2,12.1" fill="#00E676" stroke="#00E676" strokeWidth="0.4" />
              <polygon points="16.5,9.3 24,12.1 16.5,14.9 13.2,12.1" fill="#FFCA28" stroke="#FFCA28" strokeWidth="0.4" />
              <polygon points="0,25 13.2,12.1 16.5,14.9 18.5,25" fill="#FF3D57" stroke="#FF3D57" strokeWidth="0.4" />
            </g>
          </svg>
        </span>
        <span className="hero-store-text">
          <span className="hero-store-eyebrow">Coming Soon on</span>
          <span className="hero-store-name">Google Play</span>
        </span>
      </div>
    </div>
  );
}
