'use client';

import { useState } from 'react';

export default function ScreenTimeCalculator() {
  const [dailyMinutes, setDailyMinutes] = useState(45);

  const yearlyHours = Math.round((dailyMinutes * 365) / 60);
  const fullDays = yearlyHours / 24;
  const formattedDays = fullDays.toFixed(1);
  const maxTiles = 60;
  const filledTiles = Math.min(maxTiles, Math.round(fullDays));

  return (
    <div className="calc-grid">
      <div>
        <p className="sp-eyebrow">Screen-time calculator</p>
        <h2>
          A few minutes
          <br />
          <em>add up fast.</em>
        </h2>
        <p className="sp-lead">
          Estimate how much time goes to mindless short-video scrolling on a typical day, and see what reclaiming it adds up to over a year.
        </p>

        <div style={{ marginTop: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px', fontWeight: 650 }}>
            <label htmlFor="daily-minutes-slider">Daily scrolling time</label>
            <output htmlFor="daily-minutes-slider">{dailyMinutes} min / day</output>
          </div>
          <input
            id="daily-minutes-slider"
            type="range"
            min={5}
            max={240}
            step={5}
            value={dailyMinutes}
            onChange={(e) => setDailyMinutes(Number(e.target.value))}
            className="calc-slider"
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--sp-muted)' }}>
            <span>5 min</span>
            <span>2 hr</span>
            <span>4 hr</span>
          </div>
        </div>
      </div>

      <div className="calc-result" aria-live="polite">
        <p className="sp-eyebrow" style={{ marginBottom: '10px' }}>
          Over one year
        </p>
        <div className="calc-big">{yearlyHours} hrs</div>
        <p style={{ margin: '10px 0 0', fontSize: '16px', color: 'var(--sp-muted)' }}>
          About <strong>{formattedDays} full 24-hour days</strong> reclaimed per year
        </p>

        <div className="calc-tiles" aria-hidden="true">
          {Array.from({ length: maxTiles }).map((_, i) => (
            <span key={i} className={i < filledTiles ? 'calc-tile filled' : 'calc-tile'} />
          ))}
        </div>
        <p style={{ margin: '12px 0 0', fontSize: '12px', color: 'var(--sp-muted)' }}>
          Each highlighted square represents one full 24-hour day (up to 60 days shown).
        </p>
      </div>
    </div>
  );
}
