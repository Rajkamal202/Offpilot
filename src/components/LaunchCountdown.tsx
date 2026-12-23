'use client';

import { useEffect, useState } from 'react';

import { launchDateLabel, launchDateTime, launchTimeRemaining, launchTimestamp } from '@/lib/launch';

const units = ['days', 'hours', 'minutes', 'seconds'] as const;

export default function LaunchCountdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    function tick() {
      clearTimeout(timeout);
      const current = Date.now();
      setNow(current);
      const remaining = launchTimestamp - current;
      if (remaining > 0) {
        timeout = setTimeout(tick, remaining % 1000 || 1000);
      }
    }

    tick();
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearTimeout(timeout);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);

  const launched = now !== null && now >= launchTimestamp;
  const remaining = now === null ? null : launchTimeRemaining(now);

  return (
    <div className="hero-countdown">
      <p className="hero-countdown-date">
        Launch date <time dateTime={launchDateTime}>{launchDateLabel}</time>
        <span aria-hidden="true">·</span> <span>12:00 AM IST</span>
      </p>
      <p className="hero-countdown-launched" role="status">{launched && 'Launch time is here!'}</p>
      {!launched && (
        <div role="timer" aria-label="Time until the OffPilot launch">
          <dl className="hero-countdown-grid">
            {units.map((unit) => {
              const display = remaining ? String(remaining[unit]).padStart(2, '0') : '–';
              return (
                <div key={unit}>
                  <dt>{unit}</dt>
                  <dd><span key={display}>{display}</span></dd>
                </div>
              );
            })}
          </dl>
        </div>
      )}
    </div>
  );
}
