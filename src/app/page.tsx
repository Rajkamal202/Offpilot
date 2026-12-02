import HeroSection from '@/components/HeroSection';
import ProductRevealSection from '@/components/ProductRevealSection';
import VideoSection from '@/components/VideoSection';
import RemovesDeckSection from '@/components/RemovesDeckSection';
import DemoShowcaseSection from '@/components/DemoShowcaseSection';
import ChromeLaptopSection from '@/components/ChromeLaptopSection';
import ReadingSection from '@/components/ReadingSection';
import ClosingSection from '@/components/ClosingSection';
import ResearchStripSection from '@/components/ResearchStripSection';

export default function HomePage() {
  return (
    <>
      <main id="main">
        <HeroSection />
        <ProductRevealSection />
        <VideoSection />
        <RemovesDeckSection />
        <DemoShowcaseSection />
        <ChromeLaptopSection />
        <ReadingSection />
        <ClosingSection />
      </main>
      <ResearchStripSection />
      <div className="demo-progress" aria-hidden="true">
        <div className="demo-progress-fill" />
      </div>
    </>
  );
}
