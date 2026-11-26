'use client';

import React, { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bookmark, BookmarkCheck, Rotate3d, SlidersHorizontal } from 'lucide-react';
import { ARTWORKS, getArtworkBySlug, getDisciplineById } from '@/data/artworks';
import SpotlightCard from '@/components/reactbits/SpotlightCard/SpotlightCard';
import BlurText from '@/components/reactbits/BlurText/BlurText';
import { RetroArcadeGames } from '@/components/RetroArcadeGames';
import { useCollection } from '@/lib/collection-context';

const SculptureCanvas3D = dynamic(
  () => import('@/components/SculptureCanvas3D').then((m) => m.SculptureCanvas3D),
  { ssr: false }
);

function ChapterHeader({
  disciplineId,
}: {
  disciplineId: 'pintura' | 'modelagem-3d' | 'video-games';
}) {
  const disc = getDisciplineById(disciplineId);
  const works = ARTWORKS.filter((a) => a.discipline === disciplineId);

  return (
    <div className="flex flex-col gap-5 mb-10">
      <div className="space-y-3 max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span
            className="px-3 py-1 rounded-full text-[#FAF6EE]"
            style={{ backgroundColor: disc.accent }}
          >
            Capítulo {disc.index}
          </span>
          <span className="text-[#5A524B]">Aquarela: {disc.washLabel}</span>
        </div>

        <BlurText
          text={disc.name}
          animateBy="words"
          direction="bottom"
          delay={35}
          className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.02] uppercase tracking-tight text-[#1A1715]"
        />

        <p className="font-serif italic text-2xl text-[#5A524B]">{disc.tagline}</p>
        <p className="text-sm md:text-base text-[#5A524B] leading-relaxed max-w-2xl">
          {disc.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {works.map((w) => (
          <Link
            key={w.slug}
            href={`/acervo/${w.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 hover:bg-[#1A1715] hover:text-[#FAF6EE] border border-[#1A1715]/15 font-mono text-[10px] uppercase tracking-[0.15em] text-[#1A1715] transition-colors cursor-pointer"
          >
            <span>Dossiê: {w.title}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ChaptersPartOne() {
  const pinturaRef = useRef<HTMLElement>(null);
  const gamesRef = useRef<HTMLElement>(null);
  const { isSaved, toggleSaved, setCursorLabel } = useCollection();

  const [splitPos, setSplitPos] = useState(50);
  const [pigmentTint, setPigmentTint] = useState('#D94E28');

  // 360-degree interactive spin state for Modelagem 3D cards
  const [spinAngles, setSpinAngles] = useState<Record<number, number>>({});
  const [autoSpin360, setAutoSpin360] = useState(true);

  const pintura = getDisciplineById('pintura');
  const modelagem = getDisciplineById('modelagem-3d');
  const games = getDisciplineById('video-games');

  const pinturaWorks = ARTWORKS.filter((a) => a.discipline === 'pintura');
  const modelagemWorks = ARTWORKS.filter((a) => a.discipline === 'modelagem-3d');
  const gamesWorks = ARTWORKS.filter((a) => a.discipline === 'video-games');

  const triggerSpin360 = (idx: number) => {
    setSpinAngles((prev) => ({ ...prev, [idx]: (prev[idx] ?? 0) + 360 }));
  };

  return (
    <>
      {/* 01 — QUADROS ARTÍSTICOS & PINTURA */}
      <section
        id="pintura"
        ref={pinturaRef}
        className="relative py-24 md:py-32 px-5 md:px-10 border-b border-[#1A1715]/10"
      >
        <div className="max-w-[1440px] mx-auto space-y-10">
          <ChapterHeader disciplineId="pintura" />

          {/* Exact Matching Composition: Classical Oil vs Uploaded Watercolor Version */}
          <div className="ars-paper-card rounded-3xl p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-[#1A1715]/15 select-none">
              {/* Right side: Exact Watercolor Painting of the Classical Masterpiece */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/curated/painting-classic-watercolor.jpg"
                alt="Versão em aquarela fluida da pintura clássica"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 mix-blend-multiply opacity-20 transition-colors duration-500"
                style={{ backgroundColor: pigmentTint }}
              />

              {/* Left side: Original Classical Oil Painting */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/curated/painting-classic-2.jpg"
                  alt="Pintura clássica a óleo"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
                style={{ left: `${splitPos}%` }}
              >
                <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#1A1715] text-[#FAF6EE] border-2 border-white flex items-center justify-center shadow-md">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </span>
              </div>

              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#1A1715]/80 text-[#FAF6EE] font-mono text-[9px] uppercase tracking-[0.16em]">
                Óleo Clássico
              </span>
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#FAF6EE]/92 text-[#1A1715] font-mono text-[9px] uppercase tracking-[0.16em]">
                Aquarela Fluida
              </span>

              <input
                type="range"
                min={5}
                max={95}
                value={splitPos}
                onChange={(e) => setSplitPos(Number(e.target.value))}
                aria-label="Comparar pintura a óleo clássica com sua versão em aquarela"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D94E28]">
                Ateliê Interativo // Arraste a Cortina
              </span>
              <h3 className="font-display font-bold text-2xl text-[#1A1715]">
                Mesma Obra: Óleo Barroco × Aquarela Fluida
              </h3>
              <p className="text-sm text-[#5A524B] leading-relaxed">
                Deslize a cortina sobre a mesma composição para ver como o chiaroscuro denso do óleo transforma-se na leveza luminosa da aquarela. Escolha um pigmento abaixo para tingir o papel:
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {[
                  { hex: '#D94E28', name: 'Vermelhão' },
                  { hex: '#1E5A7A', name: 'Azul Cobalto' },
                  { hex: '#B58428', name: 'Ocre Dourado' },
                  { hex: '#B8426B', name: 'Carmim Sakura' },
                ].map((pig) => (
                  <button
                    key={pig.hex}
                    type="button"
                    onClick={() => setPigmentTint(pig.hex)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border font-mono text-[10px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                      pigmentTint === pig.hex
                        ? 'border-[#1A1715] bg-[#1A1715] text-[#FAF6EE]'
                        : 'border-[#1A1715]/15 bg-white/80 text-[#1A1715]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/50"
                      style={{ backgroundColor: pig.hex }}
                    />
                    <span>{pig.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start"
            style={{ perspective: '1200px' }}
          >
            {pintura.showcaseImages.map((img, i) => {
              const linkedWork =
                getArtworkBySlug(img.artworkSlug) ?? pinturaWorks[i % pinturaWorks.length];
              const saved = isSaved(linkedWork.slug);
              const rotation = i % 2 === 0 ? '-rotate-1' : 'rotate-1';
              const offset = i % 2 === 1 ? 'lg:mt-10' : '';

              return (
                <article
                  key={img.src}
                  style={{ transformStyle: 'preserve-3d' }}
                  className={`pintura-frame group bg-[#FFFDF8] p-3 pb-5 border border-[#1A1715]/15 shadow-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 hover:-translate-y-2 hover:shadow-[0_28px_55px_rgba(26,23,21,0.24)] hover:[transform:perspective(1200px)_translateZ(36px)_scale(1.03)] ${rotation} ${offset}`}
                >
                  <Link
                    href={`/acervo/${linkedWork.slug}`}
                    onMouseEnter={() => setCursorLabel('ENTRAR NA OBRA')}
                    onMouseLeave={() => setCursorLabel(null)}
                    className="block relative aspect-[3/4] overflow-hidden bg-[#1A1715] cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.caption}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.28]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 border-[10px] border-white/0 group-hover:border-white/20 scale-110 group-hover:scale-100 transition-all duration-700"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(26,23,21,0.45)_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#FAF6EE]/92 font-mono text-[9px] uppercase tracking-[0.18em] text-[#1A1715] shadow-sm">
                      {img.tag}
                    </span>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#D94E28] text-[#FAF6EE] font-mono text-[9px] uppercase tracking-[0.16em] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                      Zoom 3D ↗
                    </span>
                  </Link>

                  <div className="mt-4 px-1 flex items-start justify-between gap-2">
                    <div>
                      <p className="font-serif italic text-lg text-[#1A1715] leading-snug">
                        {img.caption}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#D94E28] mt-1">
                        {linkedWork.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaved(linkedWork.slug)}
                      aria-label={`Salvar ${linkedWork.title}`}
                      className="p-2 rounded-full border border-[#1A1715]/15 text-[#1A1715] hover:bg-[#D94E28] hover:text-[#FAF6EE] hover:border-[#D94E28] transition-colors shrink-0 cursor-pointer"
                    >
                      {saved ? (
                        <BookmarkCheck className="w-3.5 h-3.5" />
                      ) : (
                        <Bookmark className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 — MODELAGEM 3D & ESCULTURA ESPACIAL: Globo Terrestre 3D + Cards com Rotação 360° */}
      <section
        id="modelagem-3d"
        className="relative py-24 md:py-32 px-5 md:px-10 border-b border-[#1A1715]/10"
      >
        <div className="max-w-[1440px] mx-auto space-y-6">
          <ChapterHeader disciplineId="modelagem-3d" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Planet Earth 3D Globe Viewport */}
            <div className="lg:col-span-5 ars-paper-card rounded-3xl p-4 flex flex-col justify-between min-h-[440px]">
              <div className="px-2 pt-1 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E5A7A]">
                  Globo Terrestre 3D // WebGL
                </span>
                <span className="font-mono text-[10px] text-[#5A524B]">Three.js / R3F</span>
              </div>
              <div className="flex-1 min-h-[380px] rounded-2xl overflow-hidden bg-[url('/textures/night-sky.png')] bg-cover bg-center bg-[#060D1C] mt-3 border border-sky-400/25">
                <SculptureCanvas3D interactive showControls />
              </div>
            </div>

            {/* 360-degree Spatial Rotating 3D Cards */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E5A7A] inline-flex items-center gap-1.5">
                  <Rotate3d className="w-4 h-4" />
                  <span>Animação Espacial 360° (clique no botão 360° ou passe o cursor)</span>
                </span>
                <button
                  type="button"
                  onClick={() => setAutoSpin360((v) => !v)}
                  className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    autoSpin360
                      ? 'bg-[#1E5A7A] text-[#FAF6EE]'
                      : 'bg-white/80 border border-[#1A1715]/15 text-[#1A1715]'
                  }`}
                >
                  {autoSpin360 ? 'Órbita 360° Ativa' : 'Pausar Órbita'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" style={{ perspective: '1400px' }}>
                {modelagem.showcaseImages.map((img, i) => {
                  const linkedWork =
                    getArtworkBySlug(img.artworkSlug) ?? modelagemWorks[i % modelagemWorks.length];
                  const manualSpin = spinAngles[i] ?? 0;

                  return (
                    <motion.div
                      key={img.src}
                      animate={
                        autoSpin360
                          ? { rotateY: [manualSpin, manualSpin + 360] }
                          : { rotateY: manualSpin }
                      }
                      transition={
                        autoSpin360
                          ? { duration: 14 + i * 2.5, repeat: Infinity, ease: 'linear' }
                          : { type: 'spring', stiffness: 120, damping: 18 }
                      }
                      whileHover={{ scale: 1.03 }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="relative h-[255px] rounded-[22px] border border-[#1A1715]/15 bg-white shadow-xl overflow-hidden"
                    >
                      {/* Front face */}
                      <Link
                        href={`/acervo/${linkedWork.slug}`}
                        onMouseEnter={() => setCursorLabel('360° 3D')}
                        onMouseLeave={() => setCursorLabel(null)}
                        className="block relative w-full h-full cursor-pointer"
                        style={{ backfaceVisibility: 'hidden' }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={img.caption}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1A1715]/88 via-[#1A1715]/40 to-transparent text-[#FAF6EE]">
                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#F5D08A]">
                            {img.tag}
                          </span>
                          <p className="font-display font-bold text-sm md:text-base mt-0.5 leading-snug">
                            {img.caption}
                          </p>
                        </div>
                      </Link>

                      {/* Back face visible during the 360° rotation! */}
                      <div
                        className="absolute inset-0 bg-[#18293A] text-[#FAF6EE] p-5 flex flex-col justify-between"
                        style={{
                          transform: 'rotateY(180deg)',
                          backfaceVisibility: 'hidden',
                        }}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#8CC2E8]">
                          <span>MALHA 360° // VERSO</span>
                          <Rotate3d className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-serif italic text-xl text-[#F5D08A]">
                            {linkedWork.title}
                          </p>
                          <p className="text-xs text-[#FAF6EE]/80 mt-2 leading-relaxed">
                            {linkedWork.innovationLeap}
                          </p>
                        </div>
                        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8CC2E8]">
                          Rotação contínua em eixo Y
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          triggerSpin360(i);
                        }}
                        aria-label={`Girar 360 graus ${img.caption}`}
                        className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-[#FAF6EE]/90 text-[#1A1715] font-mono text-[9px] uppercase tracking-[0.14em] border border-[#1A1715]/15 hover:bg-[#1E5A7A] hover:text-[#FAF6EE] transition-colors cursor-pointer"
                      >
                        360° ↻
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — VIDEO GAMES: Zelda, Pac-Man, GTA + Mini Arcade Jogável */}
      <section
        id="video-games"
        ref={gamesRef}
        className="relative py-24 md:py-32 px-5 md:px-10 border-b border-[#1A1715]/10"
      >
        <div className="max-w-[1440px] mx-auto space-y-10">
          <ChapterHeader disciplineId="video-games" />

          <RetroArcadeGames />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {games.showcaseImages.map((img, i) => {
              const linkedWork =
                getArtworkBySlug(img.artworkSlug) ?? gamesWorks[i % gamesWorks.length];
              const isHero = i === 0;

              return (
                <div
                  key={img.src}
                  className={`game-chamfer-card ${isHero ? 'lg:col-span-7' : 'lg:col-span-5'} ${
                    i === 2 ? 'lg:col-span-12' : ''
                  }`}
                >
                  <SpotlightCard
                    theme="light"
                    spotlightColor="#2F6B55"
                    intensity={0.2}
                    borderGlow={0.65}
                    className="h-full border border-[#1A1715]/15 bg-[#FAF6EE]/90 p-4 md:p-5 flex flex-col justify-between"
                    style={{
                      clipPath:
                        'polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 26px 100%, 0 calc(100% - 26px))',
                    }}
                  >
                    <Link
                      href={`/acervo/${linkedWork.slug}`}
                      onMouseEnter={() => setCursorLabel('CLÁSSICO')}
                      onMouseLeave={() => setCursorLabel(null)}
                      className={`group block relative overflow-hidden cursor-pointer ${
                        isHero ? 'h-72 md:h-96' : i === 2 ? 'h-64 md:h-80' : 'h-72 md:h-96'
                      }`}
                      style={{
                        clipPath:
                          'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px))',
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.src}
                        alt={img.caption}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 bg-[#1A1715]/85 text-[#FAF6EE] font-mono text-[10px] uppercase tracking-[0.18em]">
                        {img.tag}
                      </span>
                    </Link>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-display font-bold text-lg md:text-xl text-[#1A1715]">
                          {img.caption}
                        </p>
                        <p className="font-mono text-[11px] text-[#2F6B55] mt-0.5">
                          {linkedWork.innovationLeap}
                        </p>
                      </div>
                      <Link
                        href={`/acervo/${linkedWork.slug}`}
                        className="shrink-0 w-10 h-10 rounded-full border border-[#1A1715]/20 flex items-center justify-center hover:bg-[#2F6B55] hover:text-[#FAF6EE] transition-colors cursor-pointer"
                        aria-label={`Abrir ${linkedWork.title}`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
