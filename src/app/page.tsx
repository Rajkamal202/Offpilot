import type { Metadata } from 'next';

import HeroSection from '@/components/HeroSection';
import ProductRevealSection from '@/components/ProductRevealSection';
import RemovesDeckSection from '@/components/RemovesDeckSection';
import DemoShowcaseSection from '@/components/DemoShowcaseSection';
import ChromeLaptopSection from '@/components/ChromeLaptopSection';
import ReadingSection from '@/components/ReadingSection';
import ClosingSection from '@/components/ClosingSection';
import ResearchStripSection from '@/components/ResearchStripSection';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <main id="main">
        <HeroSection />
        <ProductRevealSection />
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
