'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { INNOVATION_ERAS } from '@/data/artworks';

const ERA_IMAGES = [
  '/images/curated/painting-classic-watercolor.jpg', // 01 Pintura
  '/images/icons/book-got-illus.jpg',                // 02 Livros
  '/images/icons/music-mozart.jpg',                  // 03 Música
  '/images/generated/cinema-anamorphic-set.jpg',     // 04 Filmes
  '/images/icons/anime-dbz.jpg',                     // 05 Animes
  '/images/icons/game-zelda.jpg',                    // 06 Video Games
  '/images/curated/sculpture-blender-viewport.jpg',  // 07 Modelagem 3D
  '/images/icons/series-got-hbo.jpg',                // 08 Séries
  '/images/generated/generative-prism-room.jpg',     // 09 Arte Generativa
];

export function InnovationTimelineSection() {
  const outerRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTravel, setMaxTravel] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const measure = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      const vp = viewportRef.current;
      const track = trackRef.current;
      if (!vp || !track || !desktop) {
        setMaxTravel(0);
        return;
      }
      const distance = Math.max(0, track.scrollWidth - vp.clientWidth + 40);
      setMaxTravel(distance);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Sticky scroll progress across the tall desktop section:
  // [0 .. 0.08] holds MARCO 01 visible on screen before sliding begins
  // [0.08 .. 0.92] smoothly scrubs all 9 eras from right to left
  // [0.92 .. 1.00] settles on MARCO 09 so scroll continues effortlessly to Footer
  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 0.08, 0.92, 1],
    [0, 0, isDesktop ? -maxTravel : 0, isDesktop ? -maxTravel : 0]
  );
  const progressScale = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [0, 0, 1, 1]);

  return (
    <section
      id="cronologia"
      ref={outerRef}
      className="relative lg:h-[420vh] border-b border-[#1A1715]/10"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center py-20 lg:py-8 overflow-x-clip">
        <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 mb-6 lg:mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#1D7A82]">
              Linha do Tempo Horizontal // Todas as 9 Formas de Arte
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl uppercase tracking-tight text-[#1A1715]">
              Cada salto tecnológico nasceu de um{' '}
              <span className="font-serif italic font-normal text-[#D94E28]">desejo artístico</span>
            </h2>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A524B]">
            Role para atravessar todas as 9 artes (1415 → 2026)
          </p>
        </div>

        {/* Smooth Horizontal Progress Ruler */}
        <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 mb-6 lg:mb-8">
          <div className="relative h-1.5 w-full bg-[#1A1715]/12 rounded-full overflow-hidden">
            <motion.div
              style={{ scaleX: progressScale }}
              className="h-full w-full bg-[#D94E28] origin-left"
            />
          </div>
        </div>

        {/* Viewport clip on Desktop, touch horizontal scroll on Mobile */}
        <div
          ref={viewportRef}
          className="w-full overflow-x-auto lg:overflow-x-hidden pb-6 lg:pb-0 snap-x snap-mandatory lg:snap-none"
        >
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex gap-7 px-5 md:px-10 w-max will-change-transform"
          >
            {INNOVATION_ERAS.map((era, idx) => (
              <article
                key={era.id}
                className="snap-start shrink-0 w-[85vw] sm:w-[440px] lg:w-[460px] ars-paper-card rounded-3xl p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#1A1715]/10 pb-3">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D94E28]">
                      MARCO 0{idx + 1}/09 · {era.period}
                    </span>
                    <span className="font-mono text-[10px] text-[#5A524B]">{era.coordinates}</span>
                  </div>

                  <div className="mt-4 aspect-[16/9] rounded-2xl overflow-hidden border border-[#1A1715]/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ERA_IMAGES[idx % ERA_IMAGES.length]}
                      alt={era.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="font-display font-bold text-xl md:text-2xl text-[#1A1715] mt-4 leading-tight">
                    {era.title}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1E5A7A] mt-1">
                    {era.disciplineBridge}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-[#1A1715]/10">
                  <p className="text-sm text-[#1A1715] leading-relaxed">{era.breakthrough}</p>
                  <p className="text-xs md:text-sm text-[#5A524B] leading-relaxed">{era.impact}</p>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
