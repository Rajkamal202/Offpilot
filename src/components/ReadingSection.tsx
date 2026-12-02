import type { CSSProperties } from 'react';
import { Fragment } from 'react';
import Link from 'next/link';
import { READING_WORDS } from '@/data/landing-data';

export default function ReadingSection() {
  return (
    <section className="reading-section" aria-label="Time on your phone">
      <div className="reading-stage">
        <h2
          id="reading-sentence"
          aria-label="You will most likely spend 60 full days a year on your phone. Do you want these back?"
        >
          {READING_WORDS.map((word) => {
            const wordSpan = (
              <span
                className="reading-word"
                aria-hidden="true"
                data-start={word.start}
                data-end={word.end}
                style={{ '--fill': '100%' } as CSSProperties}
              >
                {word.text}
              </span>
            );

            return (
              <Fragment key={`${word.start}-${word.text}`}>
                {word.isPhrase ? (
                  <span className="reading-phrase" style={{ '--underline': 1 } as CSSProperties}>
                    {wordSpan}
                    <svg className="reading-underline" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">
                      <path pathLength={1} d="M5 15 C80 4 133 18 208 11 S324 6 395 12" />
                    </svg>
                  </span>
                ) : (
                  wordSpan
                )}{' '}
              </Fragment>
            );
          })}
        </h2>
        <div className="reading-progress" aria-hidden="true">
          <span style={{ transform: 'scaleX(1)' }} />
        </div>
      </div>
      <p className="reading-source">
        Based on about four hours of daily phone use (Gallup / IFS 2023).{' '}
        <Link href="/resources#screen-time" style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>
          Calculate your own number →
        </Link>
      </p>
    </section>
  );
}
