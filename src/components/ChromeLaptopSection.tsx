import Link from 'next/link';

export default function ChromeLaptopSection() {
  return (
    <section
      className="sl-mac-reveal sl-chrome-only"
      id="desktop"
      data-sl-mac=""
      aria-labelledby="mac-heading"
      data-motion="static"
      data-open-amount="1.0000"
      data-focus-amount="1.0000"
      data-tc-w="10"
    >
      <div className="sl-mac-pin">
        <h2 className="sl-mac-title" id="mac-heading">
          OffPilot is coming
          <br />
          <span className="silver">
            to Chrome<sup className="chrome-trademark-mark">™</sup>.
          </span>
        </h2>
        <p className="chrome-home-copy">
          Customize your feeds across supported social platforms. Block distracting websites and set focus timers to
          stay focused while you work.
        </p>
        <div className="sl-mac-pair">
          <canvas
            className="sl-mac-canvas"
            role="img"
            aria-label="A 3D laptop showing Instagram with the Offpilot Chrome extension."
            width={3000}
            height={1368}
          />
          <figure
            className="sl-mac-scene sl-mac-scene--chrome"
            role="img"
            aria-label="A MacBook showing Instagram in Chrome with Offpilot extension controls."
          >
            <div className="sl-mac-rig" aria-hidden="true">
              <div className="sl-mac-base">
                <img
                  src="/assets/original/laptop/mac-keyboard.webp"
                  alt=""
                  width={1536}
                  height={1024}
                  decoding="async"
                  loading="eager"
                />
              </div>
              <div className="sl-mac-hinge" />
              <div className="sl-mac-edge">
                <img
                  src="/assets/original/laptop/mac-edge.webp"
                  alt=""
                  width={1169}
                  height={734}
                  decoding="async"
                  loading="eager"
                />
              </div>
              <div className="sl-mac-lid">
                <div className="sl-mac-face sl-mac-front">
                  <img
                    className="sl-mac-texture"
                    src="/assets/original/laptop/mac-display.webp"
                    alt=""
                    width={1562}
                    height={1007}
                    decoding="async"
                    loading="eager"
                  />
                  <div className="sl-mac-screen">
                    <img
                      className="sl-mac-screen-image sl-mac-screen-image--dark"
                      data-popup-x="2230"
                      data-popup-y="795"
                      src="/assets/brand/offpilot-browser-dark.svg"
                      alt="Instagram in Chrome with Offpilot controls for blocking Reels and Explore."
                      width={2560}
                      height={1369}
                      decoding="async"
                      loading="eager"
                    />
                    <img
                      className="sl-mac-screen-image sl-mac-screen-image--light"
                      data-popup-x="2230"
                      data-popup-y="795"
                      src="/assets/brand/offpilot-browser-light.svg"
                      alt="Instagram in Chrome with Offpilot controls for blocking Reels and Explore."
                      width={2560}
                      height={1326}
                      decoding="async"
                      loading="eager"
                    />
                  </div>
                </div>
                <div className="sl-mac-face sl-mac-back">
                  <img
                    src="/assets/original/laptop/mac-lid.webp"
                    alt=""
                    width={1536}
                    height={1024}
                    decoding="async"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </figure>
          <svg className="sl-extension-leader" aria-hidden="true">
            <path />
          </svg>
          <span className="sl-extension-spot" aria-hidden="true" />
          <figure
            className="sl-extension-detail"
            aria-label="A close-up of the Offpilot Chrome extension controls"
            aria-hidden="false"
          >
            <div className="sl-extension-loupe">
              <img
                className="sl-extension-shot-dark"
                src="/assets/brand/offpilot-browser-dark.svg"
                alt="Offpilot controls for Block Reels, Block Explore and highest video quality."
                width={2560}
                height={1369}
                decoding="async"
                loading="eager"
              />
              <img
                className="sl-extension-shot-light"
                src="/assets/brand/offpilot-browser-light.svg"
                alt="Offpilot controls for Block Reels, Block Explore and highest video quality."
                width={2560}
                height={1326}
                decoding="async"
                loading="eager"
              />
            </div>
          </figure>
        </div>
        <div className="sl-mac-actions" aria-hidden="true" />
        <div className="sl-product-cards" data-tc-w="11">
          <article className="sl-product-card sl-product-card--chrome" aria-labelledby="sl-chrome-label">
            <h3 className="sl-mac-label sl-mac-label--chrome" id="sl-chrome-label">
              OffPilot<span className="silver">for Chrome.</span>
            </h3>
            <div className="sl-mac-action">
              <Link className="button" href="/#coming-soon">
                Coming Soon · View Roadmap
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
