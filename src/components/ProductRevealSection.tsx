export default function ProductRevealSection() {
  return (
    <section className="second-feature section product-reveal" id="difference" aria-label="OffPilot product preview">
      <div className="product-phone-stage" aria-label="OffPilot app screenshots for Instagram, YouTube, iOS, and Android">
        <div
          className="device product-phone-side product-phone-left"
          aria-hidden="true"
          style={{
            transform: 'translateX(calc(-50% - 245px)) translateY(38px) rotate(-11deg) scale(0.9)',
            opacity: 1,
          }}
        >
          <img
            className="shot shot-dark"
            src="/assets/original/screenshots/shots/instagram-dark.webp"
            srcSet="/assets/original/screenshots/shots/instagram-dark-400.webp 400w, /assets/original/screenshots/shots/instagram-dark-800.webp 800w, /assets/original/screenshots/shots/instagram-dark.webp 1024w"
            sizes="(max-width: 700px) 72vw, 420px"
            alt="Instagram inside OffPilot with Reels removed"
            width={1024}
            height={1536}
            fetchPriority="high"
          />
          <img
            className="shot shot-light"
            src="/assets/original/screenshots/shots/instagram-light.webp"
            srcSet="/assets/original/screenshots/shots/instagram-light-400.webp 400w, /assets/original/screenshots/shots/instagram-light-800.webp 800w, /assets/original/screenshots/shots/instagram-light.webp 1024w"
            sizes="(max-width: 700px) 72vw, 420px"
            alt="Instagram inside OffPilot with Reels removed"
            width={1024}
            height={1536}
          />
        </div>
        <div
          className="device product-phone-side product-phone-right"
          aria-hidden="true"
          style={{
            transform: 'translateX(calc(-50% + 245px)) translateY(38px) rotate(11deg) scale(0.9)',
            opacity: 1,
          }}
        >
          <img
            className="shot shot-dark"
            src="/assets/original/screenshots/shots/youtube-dark.webp"
            srcSet="/assets/original/screenshots/shots/youtube-dark-400.webp 400w, /assets/original/screenshots/shots/youtube-dark-800.webp 800w, /assets/original/screenshots/shots/youtube-dark.webp 1024w"
            sizes="(max-width: 700px) 72vw, 420px"
            alt="YouTube inside OffPilot with Shorts removed"
            width={1024}
            height={1536}
            loading="lazy"
          />
          <img
            className="shot shot-light"
            src="/assets/original/screenshots/shots/youtube-light.webp"
            srcSet="/assets/original/screenshots/shots/youtube-light-400.webp 400w, /assets/original/screenshots/shots/youtube-light-800.webp 800w, /assets/original/screenshots/shots/youtube-light.webp 1024w"
            sizes="(max-width: 700px) 72vw, 420px"
            alt="YouTube inside OffPilot with Shorts removed"
            width={1024}
            height={1536}
            loading="lazy"
          />
        </div>
        <div
          className="device product-phone"
          style={{
            transform: 'translateX(-50%) translateY(0px) rotate(0deg) scale(1)',
            opacity: 1,
          }}
        >
          <img
            className="shot shot-ios shot-dark"
            src="/assets/original/screenshots/shots/home-dark.webp"
            alt="The OffPilot home screen on iOS, showing time spent today and feed blocking toggles"
            width={1024}
            height={1536}
            loading="lazy"
          />
          <img
            className="shot shot-ios shot-light"
            src="/assets/original/screenshots/shots/home-light.webp"
            alt="The OffPilot home screen on iOS, showing time spent today and feed blocking toggles"
            width={1024}
            height={1536}
            loading="lazy"
          />
          <img
            className="shot shot-android shot-dark"
            src="/assets/original/screenshots/shots/home-android-dark.webp"
            alt="The OffPilot home screen on Android, showing social apps arranged around OffPilot"
            width={1024}
            height={1536}
            loading="lazy"
          />
          <img
            className="shot shot-android shot-light"
            src="/assets/original/screenshots/shots/home-android-light.webp"
            alt="The OffPilot home screen on Android, showing social apps arranged around OffPilot"
            width={1024}
            height={1536}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
