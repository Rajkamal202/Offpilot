export default function VideoSection() {
  return (
    <section className="video-section section">
      <div className="video-growth" id="film" data-tc-w="2">
        <div className="video-shell" style={{ ['--video-scale' as string]: '1' }}>
          <div
            className="video-frame"
            id="video-frame"
            role="button"
            tabIndex={0}
            aria-label="Play OffPilot preview film"
            aria-pressed="false"
          >
            <img
              className="film-poster"
              src="/assets/original/video/film-poster.webp"
              alt="Still from the OffPilot short film"
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
            />
            <video
              className="film-local-video"
              muted
              loop
              playsInline
              preload="none"
              poster="/assets/original/video/film-poster.webp"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                opacity: 0,
                pointerEvents: 'none',
                transition: 'opacity 0.25s ease',
              }}
            >
              <source src="/assets/original/video/video/demo.webm" type="video/webm" />
              <source src="/assets/original/video/video/demo.mp4" type="video/mp4" />
            </video>
          </div>
          <button type="button" className="sound-toggle" id="sound-toggle" aria-pressed="false">
            Sound off
          </button>
        </div>
      </div>
    </section>
  );
}
