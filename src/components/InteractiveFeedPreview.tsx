'use client';

import { useState } from 'react';
import { FEED_PREVIEW_PLATFORMS } from '@/data/landing-data';

export default function InteractiveFeedPreview() {
  const [selectedId, setSelectedId] = useState<'instagram' | 'youtube' | 'snapchat'>('instagram');
  const [filterHidden, setFilterHidden] = useState<Record<string, boolean>>({
    instagram: true,
    youtube: true,
    snapchat: true,
  });

  const active = FEED_PREVIEW_PLATFORMS.find((p) => p.id === selectedId) ?? FEED_PREVIEW_PLATFORMS[0];
  const isFiltered = filterHidden[active.id] ?? true;

  return (
    <div className="feed-switcher">
      <div>
        <div className="feed-tabs" role="tablist" aria-label="Choose a social platform">
          {FEED_PREVIEW_PLATFORMS.map((platform) => (
            <button
              key={platform.id}
              type="button"
              role="tab"
              aria-selected={platform.id === active.id}
              className="feed-tab"
              onClick={() => setSelectedId(platform.id)}
            >
              {platform.name}
            </button>
          ))}
        </div>

        <h3 style={{ fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 700, margin: '24px 0 12px', letterSpacing: '-0.03em' }}>
          {active.name} without {active.removedFeature}.
        </h3>
        <p className="sp-lead" style={{ marginTop: 0 }}>
          {isFiltered
            ? active.keptDescription
            : `Standard ${active.name} includes endless ${active.removedFeature} feeds designed to keep you scrolling longer than planned.`}
        </p>

        <div className="feed-toggle-row">
          <div>
            <strong style={{ display: 'block', fontSize: '15px' }}>Hide {active.removedFeature}</strong>
            <span style={{ fontSize: '13px', color: 'var(--sp-muted)' }}>
              {isFiltered ? `${active.removedFeature} hidden · DMs & core view active` : `${active.removedFeature} visible (unfiltered)`}
            </span>
          </div>
          <button
            type="button"
            className="feed-toggle-btn"
            aria-pressed={isFiltered}
            onClick={() =>
              setFilterHidden((prev) => ({
                ...prev,
                [active.id]: !isFiltered,
              }))
            }
          >
            {isFiltered ? 'Enabled' : 'Disabled'}
          </button>
        </div>
      </div>

      <figure className="sp-visual-card">
        {isFiltered ? (
          <>
            <img
              className="shot-dark"
              src={active.filteredImg.replace('-light-', '-dark-')}
              alt={active.alt}
              width={400}
              height={600}
            />
            <img
              className="shot-light"
              src={active.filteredImg}
              alt={active.alt}
              width={400}
              height={600}
            />
          </>
        ) : (
          <div
            style={{
              width: 'min(100%, 310px)',
              aspectRatio: '2 / 3',
              borderRadius: '22px',
              background: 'linear-gradient(160deg, #1b1d21, #0f1013)',
              color: '#f3f4f6',
              padding: '28px 22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <span style={{ fontSize: '12px', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Unfiltered {active.name}
            </span>
            <div>
              <strong style={{ display: 'block', fontSize: '24px', marginBottom: '10px' }}>
                {active.removedFeature} Feed
              </strong>
              <p style={{ margin: 0, fontSize: '14px', color: '#9ca3af', lineHeight: 1.5 }}>
                Auto-playing short videos compete for your attention. Enable “Hide {active.removedFeature}” to preview the OffPilot view.
              </p>
            </div>
            <span style={{ fontSize: '12px', color: '#6b7280' }}>Preview comparison</span>
          </div>
        )}
        <figcaption>
          {active.name} · {isFiltered ? `${active.removedFeature} hidden` : `${active.removedFeature} visible`}
        </figcaption>
      </figure>
    </div>
  );
}
