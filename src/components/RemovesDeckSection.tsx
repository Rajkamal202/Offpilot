import type { CSSProperties } from 'react';
import { REMOVES_MORE_LOGOS } from '@/data/landing-data';

export default function RemovesDeckSection() {
  return (
    <section className="apps-inside removes crayon-ready" aria-label="What OffPilot removes">
      <div className="removes-runway">
        <div className="removes-stage">
          <div className="removes-inner" data-tc-w="3">
            <p className="removes-title">
              <span className="removes-brand" style={{ display: 'none' }}>
                <img
                  className="sl-wordmark"
                  src="/assets/brand/offpilot-wordmark.svg"
                  alt="OffPilot"
                  width={760}
                  height={160}
                />
              </span>
              <span className="removes-lead">Plus</span>
              <span className="removes-word" data-app="more">
                many more
              </span>
            </p>
            <div className="removes-deck">
              <figure
                className="removes-card"
                data-i="0"
                style={{ opacity: 0, zIndex: -4, visibility: 'hidden' }}
                data-tc-w="4"
              >
                <div className="removes-phone">
                  <div className="device app-device">
                    <img
                      className="shot shot-dark"
                      src="/assets/original/screenshots/shots/instagram-dark.webp"
                      srcSet="/assets/original/screenshots/shots/instagram-dark-400.webp 400w, /assets/original/screenshots/shots/instagram-dark-800.webp 800w, /assets/original/screenshots/shots/instagram-dark.webp 1024w"
                      sizes="(max-width: 700px) 72vw, 420px"
                      alt="Instagram running inside Offpilot. The bottom bar has Home, Search, messages and profile, with no Reels tab."
                      width={1024}
                      height={1536}
                      loading="lazy"
                    />
                    <img
                      className="shot shot-light"
                      src="/assets/original/screenshots/shots/instagram-light.webp"
                      srcSet="/assets/original/screenshots/shots/instagram-light-400.webp 400w, /assets/original/screenshots/shots/instagram-light-800.webp 800w, /assets/original/screenshots/shots/instagram-light.webp 1024w"
                      sizes="(max-width: 700px) 72vw, 420px"
                      alt="Instagram running inside Offpilot. The bottom bar has Home, Search, messages and profile, with no Reels tab."
                      width={1024}
                      height={1536}
                      loading="lazy"
                    />
                  </div>
                  <svg
                    className="crayon-note"
                    viewBox="0 0 1024 1536"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <defs>
                      <filter id="crayon-rough" x="-12%" y="-12%" width="124%" height="124%">
                        <feTurbulence
                          type="fractalNoise"
                          baseFrequency="0.035"
                          numOctaves={3}
                          seed={7}
                          result="n"
                        />
                        <feDisplacementMap
                          in="SourceGraphic"
                          in2="n"
                          scale={6}
                          xChannelSelector="R"
                          yChannelSelector="G"
                        />
                      </filter>
                    </defs>
                    <path
                      className="crayon-ring"
                      pathLength={1}
                      d="M434 1327c-2-38 35-62 78-62 45 0 80 22 81 60 1 38-35 63-79 63-44 0-78-23-80-61-1-10 2-19 6-27"
                    />
                  </svg>
                </div>
              </figure>
              <figure
                className="removes-card"
                data-i="1"
                style={{
                  transform: 'translate(-481.42px, 226.54px) rotate(-50.4deg) scale(0.832)',
                  opacity: 0,
                  zIndex: -4,
                  visibility: 'hidden',
                }}
              >
                <div className="removes-phone">
                  <div className="device app-device">
                    <img
                      className="shot shot-dark"
                      src="/assets/original/screenshots/shots/youtube-dark.webp"
                      srcSet="/assets/original/screenshots/shots/youtube-dark-400.webp 400w, /assets/original/screenshots/shots/youtube-dark-800.webp 800w, /assets/original/screenshots/shots/youtube-dark.webp 1024w"
                      sizes="(max-width: 700px) 72vw, 420px"
                      alt="YouTube running inside Offpilot. The bottom bar has Home and You only, with no Shorts tab."
                      width={1024}
                      height={1536}
                      loading="lazy"
                    />
                    <img
                      className="shot shot-light"
                      src="/assets/original/screenshots/shots/youtube-light.webp"
                      srcSet="/assets/original/screenshots/shots/youtube-light-400.webp 400w, /assets/original/screenshots/shots/youtube-light-800.webp 800w, /assets/original/screenshots/shots/youtube-light.webp 1024w"
                      sizes="(max-width: 700px) 72vw, 420px"
                      alt="YouTube running inside Offpilot. The bottom bar has Home and You only, with no Shorts tab."
                      width={1024}
                      height={1536}
                      loading="lazy"
                    />
                  </div>
                  <svg
                    className="crayon-note"
                    viewBox="0 0 1024 1536"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      className="crayon-ring"
                      pathLength={1}
                      d="M413 1316c-2-46 44-74 99-75 57-1 103 26 104 73 1 46-44 76-101 77-56 1-100-28-102-75-1-12 2-23 7-33"
                    />
                  </svg>
                </div>
              </figure>
              <figure
                className="removes-card"
                data-i="2"
                style={{
                  transform: 'translate(-367.25px, 119.33px) rotate(-36deg) scale(0.88)',
                  opacity: 0,
                  zIndex: 0,
                  visibility: 'hidden',
                }}
              >
                <div className="removes-phone">
                  <div className="device app-device">
                    <img
                      className="shot shot-dark"
                      src="/assets/original/screenshots/shots/snapchat-dark.webp"
                      srcSet="/assets/original/screenshots/shots/snapchat-dark-400.webp 400w, /assets/original/screenshots/shots/snapchat-dark-800.webp 800w, /assets/original/screenshots/shots/snapchat-dark.webp 1024w"
                      sizes="(max-width: 700px) 72vw, 420px"
                      alt="Snapchat running inside Offpilot. The top control has Chat and Stories only, with no Spotlight tab."
                      width={1024}
                      height={1536}
                      loading="lazy"
                    />
                    <img
                      className="shot shot-light"
                      src="/assets/original/screenshots/shots/snapchat-light.webp"
                      srcSet="/assets/original/screenshots/shots/snapchat-light-400.webp 400w, /assets/original/screenshots/shots/snapchat-light-800.webp 800w, /assets/original/screenshots/shots/snapchat-light.webp 1024w"
                      sizes="(max-width: 700px) 72vw, 420px"
                      alt="Snapchat running inside Offpilot. The top control has Chat and Stories only, with no Spotlight tab."
                      width={1024}
                      height={1536}
                      loading="lazy"
                    />
                  </div>
                  <svg
                    className="crayon-note"
                    viewBox="0 0 1024 1536"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      className="crayon-ring"
                      pathLength={1}
                      d="M205 310c0-28 135-45 307-45 178 0 308 18 306 47-2 28-132 44-310 44-172 0-301-17-303-44-1-9 1-17 5-24"
                    />
                  </svg>
                </div>
              </figure>
              <div
                className="removes-card removes-more"
                data-i="3"
                aria-hidden="true"
                style={{
                  transform: 'translate(0px, 0px) rotate(0deg) scale(1)',
                  opacity: 1,
                  zIndex: 10,
                  visibility: 'visible',
                }}
              >
                {REMOVES_MORE_LOGOS.map((item) => (
                  <span
                    key={item.index}
                    className={`removes-logo${item.extraClass ? ` ${item.extraClass}` : ''}`}
                    style={{ '--n': item.index } as CSSProperties}
                  >
                    <picture>
                      <img src={item.src} alt="" width={384} height={384} loading="lazy" decoding="async" />
                    </picture>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
