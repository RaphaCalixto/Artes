import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { ChaptersPartOne } from '@/components/sections/ChaptersPartOne';
import { ChaptersPartTwo } from '@/components/sections/ChaptersPartTwo';
import { ChaptersPartThree } from '@/components/sections/ChaptersPartThree';
import { InnovationTimelineSection } from '@/components/sections/InnovationTimelineSection';
import { SiteFooter } from '@/components/SiteFooter';
import { MasterpieceMosaicMarquee } from '@/components/sections/MasterpieceMosaicMarquee';

export default function HomePage() {
  return (
    <main className="relative text-[#1A1715] overflow-x-clip">
      <HeroSection />
      <MasterpieceMosaicMarquee />

      {/* 9 Dedicated Art Chapters with continuous watercolor gradient scroll */}
      <ChaptersPartOne />
      <ChaptersPartTwo />
      <ChaptersPartThree />

      <InnovationTimelineSection />
      <SiteFooter />
    </main>
  );
}
