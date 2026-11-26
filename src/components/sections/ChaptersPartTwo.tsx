'use client';

import React, { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Disc3, Film, Zap } from 'lucide-react';
import { ARTWORKS, getArtworkBySlug, getDisciplineById } from '@/data/artworks';
import { ensureGsapRegistered, gsap, useGSAP } from '@/lib/gsap';
import { AnimePipelineLab } from '@/components/AnimePipelineLab';
import BlurText from '@/components/reactbits/BlurText/BlurText';
import { useCollection } from '@/lib/collection-context';

const SonicCanvasLab = dynamic(
  () => import('@/components/SonicCanvasLab').then((m) => m.SonicCanvasLab),
  { ssr: false }
);

type AnimeLayerMode = 'final' | 'genga' | 'sakuga';
type CinemaLutMode = 'aces' | 'sepia' | 'noir' | 'golden';
type CinemaRatio = '21/9' | '16/9' | '4/3';

export function ChaptersPartTwo() {
  const musicaRef = useRef<HTMLElement>(null);
  const filmesRef = useRef<HTMLElement>(null);
  const filmStripRef = useRef<HTMLDivElement>(null);
  const { setCursorLabel } = useCollection();

  const [spinningDisc, setSpinningDisc] = useState<number>(0);
  const [playSignal, setPlaySignal] = useState<number>(0);

  const [animeLayer, setAnimeLayer] = useState<AnimeLayerMode>('final');
  const [impactFlash, setImpactFlash] = useState(false);

  const [cinemaLut, setCinemaLut] = useState<CinemaLutMode>('aces');
  const [cinemaRatio, setCinemaRatio] = useState<CinemaRatio>('21/9');

  const musica = getDisciplineById('musica');
  const animes = getDisciplineById('animes');
  const filmes = getDisciplineById('filmes');

  const musicaWorks = ARTWORKS.filter((a) => a.discipline === 'musica');
  const animeWorks = ARTWORKS.filter((a) => a.discipline === 'animes');
  const filmesWorks = ARTWORKS.filter((a) => a.discipline === 'filmes');

  useGSAP(
    () => {
      ensureGsapRegistered();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !filmStripRef.current) return;

      gsap.fromTo(
        filmStripRef.current,
        { xPercent: 4 },
        {
          xPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: filmesRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );
    },
    { scope: filmesRef }
  );

  const triggerImpactFrame = () => {
    setImpactFlash(true);
    window.setTimeout(() => setImpactFlash(false), 260);
  };

  const animeFilterClass =
    animeLayer === 'genga'
      ? 'grayscale contrast-200 brightness-110'
      : animeLayer === 'sakuga'
        ? 'saturate-150 contrast-125'
        : '';

  const cinemaLutClass =
    cinemaLut === 'sepia'
      ? 'sepia contrast-110'
      : cinemaLut === 'noir'
        ? 'grayscale contrast-150 brightness-95'
        : cinemaLut === 'golden'
          ? 'saturate-150 contrast-110 brightness-105'
          : '';

  const aspectClass =
    cinemaRatio === '21/9'
      ? 'aspect-[21/9]'
      : cinemaRatio === '16/9'
        ? 'aspect-video'
        : 'aspect-[4/3]';

  return (
    <>
      {/* 04 — MÚSICA & ARQUITETURA SONORA */}
      <section
        id="musica"
        ref={musicaRef}
        className="relative py-24 md:py-32 px-5 md:px-10 border-b border-[#1A1715]/10"
      >
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-col gap-5">
            <div className="space-y-3 max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span
                  className="px-3 py-1 rounded-full text-[#FAF6EE]"
                  style={{ backgroundColor: musica.accent }}
                >
                  Capítulo {musica.index}
                </span>
                <span className="text-[#5A524B]">Aquarela: {musica.washLabel}</span>
              </div>
              <BlurText
                text={musica.name}
                animateBy="words"
                direction="bottom"
                delay={35}
                className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.02] uppercase tracking-tight text-[#1A1715]"
              />
              <p className="font-serif italic text-2xl text-[#5A524B]">{musica.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {musicaWorks.map((w) => (
                <Link
                  key={w.slug}
                  href={`/acervo/${w.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 hover:bg-[#1A1715] hover:text-[#FAF6EE] border border-[#1A1715]/15 font-mono text-[10px] uppercase tracking-[0.15em] text-[#1A1715] transition-colors cursor-pointer"
                >
                  <span>{w.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D96B27]">
                Clique em qualquer disco para tocar a música dele (Piano · Violino · Clássico)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {musica.showcaseImages.map((img, i) => {
                  const linkedWork =
                    getArtworkBySlug(img.artworkSlug) ?? musicaWorks[i % musicaWorks.length];
                  const isSpinning = spinningDisc === i;
                  return (
                    <div key={img.src} className="flex flex-col items-center text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setSpinningDisc(i);
                          setPlaySignal((s) => s + 1);
                        }}
                        onMouseEnter={() => setCursorLabel(isSpinning ? 'TOCANDO' : 'TOCAR')}
                        onMouseLeave={() => setCursorLabel(null)}
                        aria-label={`Tocar e girar disco ${img.caption}`}
                        className="group relative cursor-pointer"
                      >
                        <motion.div
                          animate={{ rotate: isSpinning ? 360 : 0 }}
                          transition={
                            isSpinning
                              ? { duration: 7, repeat: Infinity, ease: 'linear' }
                              : { duration: 0.5 }
                          }
                          className={`relative w-44 h-44 sm:w-40 sm:h-40 xl:w-48 xl:h-48 rounded-full p-2 shadow-xl transition-colors ${
                            isSpinning
                              ? 'bg-[#D96B27] ring-4 ring-[#D96B27]/30'
                              : 'bg-[#1A1715]'
                          }`}
                        >
                          <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#FAF6EE]/40">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={img.src}
                              alt={img.caption}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="absolute inset-0 m-auto w-7 h-7 rounded-full bg-[#FAF6EE] border-4 border-[#D96B27] shadow-inner flex items-center justify-center">
                            <Disc3 className="w-3 h-3 text-[#1A1715]" />
                          </span>
                        </motion.div>
                      </button>

                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#D96B27] mt-4">
                        {isSpinning ? '● TOCANDO AGORA' : img.tag}
                      </span>
                      <Link
                        href={`/acervo/${linkedWork.slug}`}
                        className="font-display font-bold text-sm text-[#1A1715] hover:text-[#D96B27] mt-1 leading-snug max-w-[190px] cursor-pointer"
                      >
                        {img.caption}
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <SonicCanvasLab
                selectedTrackIndex={spinningDisc}
                onSelectTrackIndex={(idx) => {
                  setSpinningDisc(idx);
                  setPlaySignal((s) => s + 1);
                }}
                playSignal={playSignal}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 05 — ANIMES & MANGÁ: DBZ, Osamu Tezuka, Storyboard, Chihiro (Oscar) + Pipeline Interativo */}
      <section
        id="animes"
        className="relative py-24 md:py-32 px-5 md:px-10 border-b border-[#1A1715]/10"
      >
        <div className="max-w-[1440px] mx-auto space-y-10">
          <div className="flex flex-col gap-5">
            <div className="space-y-3 max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span
                  className="px-3 py-1 rounded-full text-[#FAF6EE]"
                  style={{ backgroundColor: animes.accent }}
                >
                  Capítulo {animes.index}
                </span>
                <span className="text-[#5A524B]">Aquarela: {animes.washLabel}</span>
              </div>
              <BlurText
                text={animes.name}
                animateBy="words"
                direction="bottom"
                delay={35}
                className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.02] uppercase tracking-tight text-[#1A1715]"
              />
              <p className="font-serif italic text-2xl text-[#5A524B]">{animes.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {animeWorks.map((w) => (
                <Link
                  key={w.slug}
                  href={`/acervo/${w.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 hover:bg-[#B8426B] hover:text-[#FAF6EE] border border-[#1A1715]/15 font-mono text-[10px] uppercase tracking-[0.15em] text-[#1A1715] transition-colors cursor-pointer"
                >
                  <span>{w.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          <div className="ars-paper-card rounded-full px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8426B] mr-1">
                Camada Visual:
              </span>
              {(
                [
                  { id: 'final', label: 'Pintura Final' },
                  { id: 'genga', label: 'Genga (Traço P&B)' },
                  { id: 'sakuga', label: 'Cor Sakuga' },
                ] as const
              ).map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setAnimeLayer(layer.id)}
                  className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    animeLayer === layer.id
                      ? 'bg-[#B8426B] text-[#FAF6EE]'
                      : 'bg-white/80 text-[#5A524B] border border-[#1A1715]/10'
                  }`}
                >
                  {layer.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={triggerImpactFrame}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A1715] text-[#FAF6EE] hover:bg-[#B8426B] transition-colors font-mono text-[10px] uppercase tracking-[0.16em] cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Disparar Impact Frame</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 4 Pillars: DBZ, Osamu Tezuka, Ekonte Storyboard, Spirited Away (Oscar) */}
            <div
              className={`lg:col-span-6 grid grid-cols-2 gap-4 transition-transform duration-150 ${
                impactFlash ? 'scale-[1.015] invert' : ''
              }`}
            >
              {animes.showcaseImages.map((img, i) => {
                const linkedWork =
                  getArtworkBySlug(img.artworkSlug) ?? animeWorks[i % animeWorks.length];
                return (
                  <Link
                    key={img.src}
                    href={`/acervo/${linkedWork.slug}`}
                    onMouseEnter={() => setCursorLabel('ANIME')}
                    onMouseLeave={() => setCursorLabel(null)}
                    className="group relative overflow-hidden border-2 border-[#1A1715] bg-white shadow-[5px_5px_0px_#1A1715] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-300 cursor-pointer aspect-[4/4.6]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.caption}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${animeFilterClass}`}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#1A1715]/95 via-[#1A1715]/60 to-transparent text-[#FAF6EE]">
                      <span className="inline-block px-2 py-0.5 bg-[#B8426B] font-mono text-[9px] uppercase tracking-[0.16em]">
                        {img.tag}
                      </span>
                      <p className="font-display font-bold text-xs sm:text-sm mt-1 leading-snug">
                        {img.caption}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Interactive 6-Stage Anime Production Pipeline — matches full height of 2x2 Anime Grid */}
            <div className="lg:col-span-6 h-full">
              <AnimePipelineLab />
            </div>
          </div>
        </div>
      </section>

      {/* 06 — FILMES & CINEMATOGRAFIA */}
      <section
        id="filmes"
        ref={filmesRef}
        className="relative py-24 md:py-32 px-5 md:px-10 border-b border-[#1A1715]/10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto space-y-10">
          <div className="flex flex-col gap-5">
            <div className="space-y-3 max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span
                  className="px-3 py-1 rounded-full text-[#FAF6EE]"
                  style={{ backgroundColor: filmes.accent }}
                >
                  Capítulo {filmes.index}
                </span>
                <span className="text-[#5A524B]">Aquarela: {filmes.washLabel}</span>
              </div>
              <BlurText
                text={filmes.name}
                animateBy="words"
                direction="bottom"
                delay={35}
                className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.02] uppercase tracking-tight text-[#1A1715]"
              />
              <p className="font-serif italic text-2xl text-[#5A524B]">{filmes.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filmesWorks.map((w) => (
                <Link
                  key={w.slug}
                  href={`/acervo/${w.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 hover:bg-[#34597A] hover:text-[#FAF6EE] border border-[#1A1715]/15 font-mono text-[10px] uppercase tracking-[0.15em] text-[#1A1715] transition-colors cursor-pointer"
                >
                  <span>{w.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          <div className="ars-paper-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#34597A] mr-1">
                <Film className="w-3.5 h-3.5" />
                <span>Color Grading (LUT):</span>
              </span>
              {(
                [
                  { id: 'aces', label: 'ACES Natural' },
                  { id: 'sepia', label: '35mm Sépia' },
                  { id: 'noir', label: 'Noir P&B' },
                  { id: 'golden', label: 'Ouro Anamórfico' },
                ] as const
              ).map((lut) => (
                <button
                  key={lut.id}
                  type="button"
                  onClick={() => setCinemaLut(lut.id)}
                  className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    cinemaLut === lut.id
                      ? 'bg-[#34597A] text-[#FAF6EE]'
                      : 'bg-white/80 text-[#5A524B] border border-[#1A1715]/10'
                  }`}
                >
                  {lut.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A524B] mr-1">
                Lente:
              </span>
              {(['21/9', '16/9', '4/3'] as const).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => setCinemaRatio(ratio)}
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] transition-colors cursor-pointer ${
                    cinemaRatio === ratio
                      ? 'bg-[#1A1715] text-[#FAF6EE]'
                      : 'bg-white/80 text-[#5A524B] border border-[#1A1715]/10'
                  }`}
                >
                  {ratio === '21/9' ? '2.39:1' : ratio}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={filmStripRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 will-change-transform"
          >
            {filmes.showcaseImages.map((img, i) => {
              const linkedWork =
                getArtworkBySlug(img.artworkSlug) ?? filmesWorks[i % filmesWorks.length];
              return (
                <Link
                  key={img.src}
                  href={`/acervo/${linkedWork.slug}`}
                  onMouseEnter={() => setCursorLabel(cinemaRatio === '21/9' ? '2.39:1' : cinemaRatio)}
                  onMouseLeave={() => setCursorLabel(null)}
                  className="group block rounded-2xl overflow-hidden bg-[#1A1715] p-2.5 shadow-xl cursor-pointer"
                >
                  <div className="flex justify-between px-2 pb-2 opacity-40" aria-hidden="true">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <span key={idx} className="w-3 h-1.5 rounded-[2px] bg-[#FAF6EE]" />
                    ))}
                  </div>

                  <div className={`relative ${aspectClass} overflow-hidden rounded-lg transition-all duration-500`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.caption}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${cinemaLutClass}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/85 via-transparent to-transparent flex items-end p-4">
                      <div>
                        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#F5D08A]">
                          {img.tag} · {cinemaLut.toUpperCase()}
                        </span>
                        <p className="font-display font-bold text-sm md:text-lg text-[#FAF6EE]">
                          {img.caption}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between px-2 pt-2 opacity-40" aria-hidden="true">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <span key={idx} className="w-3 h-1.5 rounded-[2px] bg-[#FAF6EE]" />
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
