export default function DemoShowcaseSection() {
  return (
    <>
      <div className="product-description">
        <h3>Your social apps. Without the endless feeds.</h3>
      </div>
      <section className="demo-showcase" id="demo" aria-label="OffPilot product demo">
        <div className="demo-zoom">
          <div className="demo-zoom-sticky">
            <div className="demo-zoom-frame" style={{ transform: 'scale(1)', borderRadius: '26px' }}>
              <video
                className="demo-video"
                muted
                loop
                playsInline
                preload="none"
                poster="/assets/original/video/video/demo-poster.jpg"
                aria-label="A short walkthrough showing OffPilot removing Reels, Shorts, and Spotlight from social apps"
                controls
              >
                <source src="/assets/original/video/video/demo.webm" type="video/webm" />
                <source src="/assets/original/video/video/demo.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
