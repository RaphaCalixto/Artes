'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Palette } from 'lucide-react';
import { ARTWORKS, DISCIPLINES } from '@/data/artworks';
import { ensureGsapRegistered, gsap, SplitText, useGSAP } from '@/lib/gsap';
import DecryptedText from '@/components/reactbits/DecryptedText/DecryptedText';
import Magnet from '@/components/reactbits/Magnet/Magnet';
import { useCollection } from '@/lib/collection-context';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { setCursorLabel } = useCollection();
  const [activeMini, setActiveMini] = useState<'anime' | 'sculpture' | null>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  const mainX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const mainY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const animeX = useTransform(smoothX, [-1, 1], [22, -22]);
  const animeY = useTransform(smoothY, [-1, 1], [16, -16]);

  const sculptX = useTransform(smoothX, [-1, 1], [-24, 24]);
  const sculptY = useTransform(smoothY, [-1, 1], [18, -18]);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!titleRef.current) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const split = SplitText.create(titleRef.current, {
        type: 'lines,words',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.words, {
            yPercent: 112,
            opacity: 0,
            duration: 0.9,
            stagger: 0.045,
            ease: 'power4.out',
            delay: 0.1,
          });
        },
      });

      gsap.to('.hero-scroll-depth', {
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      return () => {
        split.revert();
      };
    },
    { scope: containerRef }
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-screen pt-28 pb-12 px-5 md:px-10 overflow-hidden flex flex-col justify-between border-b border-[#1A1715]/10"
    >
      {/* Top curatorial bar */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#1A1715]/15 bg-[#FAF6EE]/80 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#D94E28]" />
          <DecryptedText
            text="EXPOSIÇÃO AQUARELA // 09 CAPÍTULOS DE ARTE & INOVAÇÃO"
            animateOn="view"
            speed={36}
            maxIterations={10}
            className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-[#1A1715]"
          />
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5A524B] hidden sm:inline">
          PIGMENTO · 3D · GAMES · MÚSICA · ANIMES · CINEMA · LIVROS
        </span>
      </div>

      {/* Main Split Editorial Hero */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-8 md:py-12">
        <div className="lg:col-span-6 space-y-5 pr-2">
          <p className="font-serif italic text-2xl sm:text-3xl text-[#D94E28]">
            Um passeio luminoso pela história viva da criação.
          </p>

          <h1
            ref={titleRef}
            className="font-display font-extrabold text-[clamp(2rem,4.2vw,4.25rem)] leading-[0.98] tracking-[-0.03em] uppercase text-[#1A1715] pr-2"
          >
            ARTE <span className="font-serif italic font-normal text-[#1E5A7A]">&amp;</span>{' '}
            INOVAÇÃO EM AQUARELA
          </h1>

          <p className="text-sm md:text-base text-[#5A524B] leading-relaxed max-w-xl">
            Conforme você rola a página, as cores do papel se transformam em um degradê contínuo — revelando um capítulo exclusivo para cada linguagem artística: quadros, modelagem 3D, video games, música, animes, filmes, séries, livros e arte generativa.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Magnet padding={45} magnetStrength={4} scale={1.04}>
              <a
                href="#pintura"
                onMouseEnter={() => setCursorLabel('EXPLORAR')}
                onMouseLeave={() => setCursorLabel(null)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#1A1715] text-[#FAF6EE] hover:bg-[#D94E28] transition-colors duration-300 font-mono text-xs uppercase tracking-[0.16em] font-medium cursor-pointer"
              >
                <span>Iniciar Exposição</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </Magnet>

            <Link
              href="/acervo"
              onMouseEnter={() => setCursorLabel('ACERVO')}
              onMouseLeave={() => setCursorLabel(null)}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-[#1A1715]/25 bg-white/70 backdrop-blur-md text-[#1A1715] hover:border-[#1E5A7A] hover:text-[#1E5A7A] transition-colors duration-300 font-mono text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              <Palette className="w-4 h-4" />
              <span>Ver Acervo ({ARTWORKS.length} Dossiês)</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Animated Multi-Plane Visual Collage — 2 small cards ALWAYS ABOVE main big card */}
        <div className="lg:col-span-6 relative h-[380px] sm:h-[460px] md:h-[510px] hero-scroll-depth">
          {/* Background Main Card (always z-10) */}
          <motion.div
            style={{ x: mainX, y: mainY, zIndex: 10 }}
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-4 sm:inset-x-8 top-4 bottom-8 rounded-3xl overflow-hidden border-2 border-white shadow-2xl"
          >
            <motion.div
              animate={{ scale: [1, 1.035, 1] }}
              transition={{ duration: 9.1, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/generated/hero-watercolor-atelier.jpg"
                alt="Ateliê de arte contemporânea banhado em aquarela com prismas 3D e pinceladas"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Small Card 1: Anime (always ON TOP at z-30/z-40) */}
          <motion.a
            href="#animes"
            onClick={() => setActiveMini('anime')}
            style={{ x: animeX, y: animeY, zIndex: activeMini === 'anime' ? 40 : 30 }}
            initial={{ opacity: 0, x: -24, rotate: -12 }}
            animate={{ opacity: 1, x: 0, rotate: -6 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.08, rotate: 0 }}
            onMouseEnter={() => setCursorLabel('ANIMES')}
            onMouseLeave={() => setCursorLabel(null)}
            aria-label="Ir para o capítulo de Animes"
            className="hidden sm:block absolute left-0 top-6 w-40 md:w-48 aspect-[4/3] rounded-2xl overflow-hidden border-[3px] border-white shadow-2xl cursor-pointer"
          >
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-1, 1.5, -1] }}
              transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/generated/anime-sakuga-sky.jpg"
                alt="Arte estilo anime com nuvens em guache e luz dourada"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.a>

          {/* Small Card 2: 3D Sculpture (always ON TOP at z-30/z-40) */}
          <motion.a
            href="#modelagem-3d"
            onClick={() => setActiveMini('sculpture')}
            style={{ x: sculptX, y: sculptY, zIndex: activeMini === 'sculpture' ? 40 : 30 }}
            initial={{ opacity: 0, x: 24, rotate: 10 }}
            animate={{ opacity: 1, x: 0, rotate: 4 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.08, rotate: 0 }}
            onMouseEnter={() => setCursorLabel('3D PBR')}
            onMouseLeave={() => setCursorLabel(null)}
            aria-label="Ir para o capítulo de Modelagem 3D"
            className="absolute right-0 bottom-0 w-44 md:w-56 aspect-[4/3] rounded-2xl overflow-hidden border-[3px] border-white shadow-2xl cursor-pointer"
          >
            <motion.div
              animate={{ y: [0, 10, 0], rotate: [1, -1.5, 1] }}
              transition={{ duration: 7.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/generated/sculpture-3d-glass.jpg"
                alt="Escultura 3D em vidro dicroico e latão sobre pedestal"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.a>
        </div>
      </div>

      {/* Chapter Quick Jump Strip */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto pt-6 border-t border-[#1A1715]/10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5A524B] mr-2">
            Capítulos:
          </span>
          {DISCIPLINES.map((disc) => (
            <a
              key={disc.id}
              href={`#${disc.id}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/75 hover:bg-[#1A1715] hover:text-[#FAF6EE] border border-[#1A1715]/12 font-mono text-[10px] uppercase tracking-[0.14em] text-[#1A1715] transition-colors cursor-pointer"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: disc.accent }}
              />
              <span>{disc.index} · {disc.shortName}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
