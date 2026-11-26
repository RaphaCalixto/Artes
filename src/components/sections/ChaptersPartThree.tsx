'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Hand, RotateCcw, Sparkles } from 'lucide-react';
import { ARTWORKS, getArtworkBySlug, getDisciplineById } from '@/data/artworks';
import { Draggable, ensureGsapRegistered, gsap, useGSAP } from '@/lib/gsap';
import BlurText from '@/components/reactbits/BlurText/BlurText';
import { useCollection } from '@/lib/collection-context';

// Real iconic classic book covers (shown when book is CLOSED) vs editorial spreads (shown when OPEN)
const CLASSIC_BOOK_COVERS = [
  {
    coverSrc: '/images/icons/book-got.jpg',
    author: 'George R. R. Martin',
    bookTitle: 'A Guerra dos Tronos',
    year: '1996',
    quote: '“Um leitor vive mil vidas antes de morrer. Quem nunca lê vive apenas uma.”',
    spineColor: '#243447',
  },
  {
    coverSrc: '/images/icons/book-1984.jpg',
    author: 'George Orwell',
    bookTitle: '1984',
    year: '1949',
    quote: '“Quem controla o passado controla o futuro; quem controla o presente controla o passado.”',
    spineColor: '#8F2D2D',
  },
  {
    coverSrc: '/images/icons/book-shakespeare.jpg',
    author: 'William Shakespeare',
    bookTitle: 'Hamlet',
    year: '1603',
    quote: '“Há mais coisas no céu e na terra do que sonha a nossa vã filosofia.”',
    spineColor: '#3B2848',
  },
  {
    coverSrc: '/images/icons/book-quixote.jpg',
    author: 'Miguel de Cervantes',
    bookTitle: 'Dom Quixote',
    year: '1605',
    quote: '“Trocar o mundo real por moinhos gigantes foi o primeiro ato da ficção moderna.”',
    spineColor: '#7A5423',
  },
];

export function ChaptersPartThree() {
  const [activeEpisode, setActiveEpisode] = useState(0);
  const [openBooks, setOpenBooks] = useState<Record<number, boolean>>({ 0: true });
  const [hoveredGenIdx, setHoveredGenIdx] = useState<number | null>(null);
  const deckBoundsRef = useRef<HTMLDivElement>(null);
  const zIndexRef = useRef(20);
  const { setCursorLabel } = useCollection();

  const series = getDisciplineById('series');
  const livros = getDisciplineById('livros');
  const generativa = getDisciplineById('arte-generativa');

  const seriesWorks = ARTWORKS.filter((a) => a.discipline === 'series');
  const livrosWorks = ARTWORKS.filter((a) => a.discipline === 'livros');
  const genWorks = ARTWORKS.filter((a) => a.discipline === 'arte-generativa');

  useGSAP(
    () => {
      ensureGsapRegistered();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !deckBoundsRef.current) return;

      const instances = Draggable.create('.gen-draggable-card', {
        type: 'x,y',
        bounds: deckBoundsRef.current,
        inertia: true,
        edgeResistance: 0.72,
        allowNativeTouchScrolling: true,
        onPress() {
          zIndexRef.current += 1;
          this.target.style.zIndex = String(zIndexRef.current);
        },
      });

      return () => {
        instances.forEach((d) => d.kill());
      };
    },
    { scope: deckBoundsRef }
  );

  const toggleBook = (idx: number) => {
    setOpenBooks((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const resetDraggableDeck = () => {
    if (!deckBoundsRef.current) return;
    const cards = deckBoundsRef.current.querySelectorAll('.gen-draggable-card');
    cards.forEach((card, i) => {
      gsap.to(card, {
        x: 0,
        y: 0,
        rotation: (i - 2) * 5,
        duration: 0.65,
        ease: 'back.out(1.4)',
      });
    });
  };

  return (
    <>
      {/* 07 — SÉRIES & DRAMATURGIA SERIALIZADA: Casterly Rock (GoT) + Accordion Expansível */}
      <section
        id="series"
        className="relative py-24 md:py-32 px-5 md:px-10 border-b border-[#1A1715]/10"
      >
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-col gap-5">
            <div className="space-y-3 max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span
                  className="px-3 py-1 rounded-full text-[#FAF6EE]"
                  style={{ backgroundColor: series.accent }}
                >
                  Capítulo {series.index}
                </span>
                <span className="text-[#5A524B]">Aquarela: {series.washLabel}</span>
              </div>
              <BlurText
                text={series.name}
                animateBy="words"
                direction="bottom"
                delay={35}
                className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.02] uppercase tracking-tight text-[#1A1715]"
              />
              <p className="font-serif italic text-2xl text-[#5A524B]">{series.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {seriesWorks.map((w) => (
                <Link
                  key={w.slug}
                  href={`/acervo/${w.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 hover:bg-[#5F6E3D] hover:text-[#FAF6EE] border border-[#1A1715]/15 font-mono text-[10px] uppercase tracking-[0.15em] text-[#1A1715] transition-colors cursor-pointer"
                >
                  <span>{w.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-3.5 lg:h-[440px]">
            {series.showcaseImages.map((img, i) => {
              const expanded = activeEpisode === i;
              const linkedWork =
                getArtworkBySlug(img.artworkSlug) ?? seriesWorks[i % seriesWorks.length];

              return (
                <motion.div
                  key={img.src}
                  layout
                  onMouseEnter={() => setActiveEpisode(i)}
                  onClick={() => setActiveEpisode(i)}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className={`relative overflow-hidden rounded-3xl border border-[#1A1715]/15 bg-white shadow-lg cursor-pointer ${
                    expanded ? 'lg:flex-[3.2] h-80 lg:h-full' : 'lg:flex-[1] h-28 lg:h-full'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.caption}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-300 ${
                      expanded
                        ? 'bg-gradient-to-t from-[#1A1715]/85 via-[#1A1715]/20 to-transparent'
                        : 'bg-[#1A1715]/45'
                    }`}
                  />

                  <div className="absolute inset-0 p-5 flex flex-col justify-between text-[#FAF6EE]">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-[#FAF6EE]/90 text-[#1A1715] font-mono text-[10px] uppercase tracking-[0.16em]">
                        EP. 0{i + 1} · {img.tag}
                      </span>
                      {expanded && (
                        <Link
                          href={`/acervo/${linkedWork.slug}`}
                          className="w-9 h-9 rounded-full bg-[#5F6E3D] text-[#FAF6EE] flex items-center justify-center hover:scale-105 transition-transform"
                          aria-label={`Abrir ${linkedWork.title}`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      )}
                    </div>

                    <div>
                      <p
                        className={`font-display font-bold transition-all ${
                          expanded ? 'text-xl md:text-2xl' : 'text-sm truncate'
                        }`}
                      >
                        {img.caption}
                      </p>
                      {expanded && (
                        <p className="text-xs md:text-sm text-[#FAF6EE]/85 mt-1 max-w-md">
                          {linkedWork.summary}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 08 — LIVROS & LITERATURA: Capas Reais Clássicas (Fechado) vs Páginas Ilustradas (Aberto) */}
      <section
        id="livros"
        className="relative py-24 md:py-32 px-5 md:px-10 border-b border-[#1A1715]/10"
      >
        <div className="max-w-[1440px] mx-auto space-y-10">
          <div className="flex flex-col gap-5">
            <div className="space-y-3 max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span
                  className="px-3 py-1 rounded-full text-[#FAF6EE]"
                  style={{ backgroundColor: livros.accent }}
                >
                  Capítulo {livros.index}
                </span>
                <span className="text-[#5A524B]">Aquarela: {livros.washLabel}</span>
              </div>
              <BlurText
                text={livros.name}
                animateBy="words"
                direction="bottom"
                delay={35}
                className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.02] uppercase tracking-tight text-[#1A1715]"
              />
              <p className="font-serif italic text-2xl text-[#5A524B]">{livros.tagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOpenBooks({ 0: true, 1: true, 2: true, 3: true })}
                className="px-4 py-2 rounded-full bg-[#8F3D3D] text-[#FAF6EE] hover:bg-[#1A1715] font-mono text-[10px] uppercase tracking-[0.15em] transition-colors cursor-pointer"
              >
                Abrir Todos os Livros
              </button>
              <button
                type="button"
                onClick={() => setOpenBooks({})}
                className="px-4 py-2 rounded-full bg-white/80 border border-[#1A1715]/15 text-[#1A1715] hover:border-[#8F3D3D] font-mono text-[10px] uppercase tracking-[0.15em] transition-colors cursor-pointer"
              >
                Ver Capas Fechadas
              </button>
              {livrosWorks.map((w) => (
                <Link
                  key={w.slug}
                  href={`/acervo/${w.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 hover:bg-[#8F3D3D] hover:text-[#FAF6EE] border border-[#1A1715]/15 font-mono text-[10px] uppercase tracking-[0.15em] text-[#1A1715] transition-colors cursor-pointer"
                >
                  <span>{w.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8F3D3D]">
            Clique na capa clássica (Game of Thrones, 1984, Hamlet, Dom Quixote) para abrir o livro e revelar suas páginas internas
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {livros.showcaseImages.map((innerImg, i) => {
              const linkedWork =
                getArtworkBySlug(innerImg.artworkSlug) ?? livrosWorks[i % livrosWorks.length];
              const bookMeta = CLASSIC_BOOK_COVERS[i % CLASSIC_BOOK_COVERS.length];
              const isOpen = Boolean(openBooks[i]);

              return (
                <div
                  key={bookMeta.bookTitle}
                  className="relative h-[420px]"
                  style={{ perspective: '1400px' }}
                >
                  {/* INNER SPREAD (completely different visual & literary excerpt!) */}
                  <div className="absolute inset-0 rounded-r-2xl bg-[#FFFDF8] border border-[#1A1715]/15 border-l-[8px] border-l-[#5E2424] p-5 flex flex-col justify-between shadow-xl overflow-hidden">
                    <motion.div
                      animate={{ y: isOpen ? 0 : -24, opacity: isOpen ? 1 : 0 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                      className="absolute top-0 right-6 w-5 h-16 bg-[#D94E28] shadow-md"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)' }}
                      aria-hidden="true"
                    />

                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8F3D3D]">
                        PÁGINA INTERNA · {bookMeta.bookTitle.toUpperCase()}
                      </span>
                      <div className="mt-3 aspect-[16/10] rounded-lg overflow-hidden border border-[#1A1715]/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={innerImg.src}
                          alt={innerImg.caption}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <blockquote className="font-serif italic text-base text-[#1A1715] mt-3.5 leading-snug">
                        {bookMeta.quote}
                      </blockquote>
                      <p className="font-mono text-[10px] text-[#5A524B] mt-2">
                        — {bookMeta.author} ({bookMeta.year})
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#1A1715]/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => toggleBook(i)}
                        className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5A524B] hover:text-[#1A1715] cursor-pointer"
                      >
                        Fechar capa
                      </button>
                      <Link
                        href={`/acervo/${linkedWork.slug}`}
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8F3D3D] hover:text-[#1A1715] font-medium cursor-pointer"
                      >
                        <span>Ler Dossiê</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* CLOSED FRONT COVER (Real Classic Book Cover!) */}
                  <motion.button
                    type="button"
                    onClick={() => toggleBook(i)}
                    onMouseEnter={() => setCursorLabel(isOpen ? 'FECHAR' : 'ABRIR LIVRO')}
                    onMouseLeave={() => setCursorLabel(null)}
                    animate={{
                      rotateY: isOpen ? -152 : 0,
                      boxShadow: isOpen
                        ? '-12px 16px 24px rgba(26,23,21,0.18)'
                        : '10px 18px 32px rgba(26,23,21,0.24)',
                    }}
                    whileHover={!isOpen ? { rotateY: -20, y: -6 } : undefined}
                    transition={{ type: 'spring', stiffness: 145, damping: 20 }}
                    style={{
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                      borderLeftColor: bookMeta.spineColor,
                    }}
                    aria-label={isOpen ? `Fechar ${bookMeta.bookTitle}` : `Abrir ${bookMeta.bookTitle}`}
                    className="absolute inset-0 rounded-r-2xl bg-[#1E1A18] text-[#FAF6EE] border-l-[14px] p-4 flex flex-col justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5D08A]">
                      <span>{bookMeta.year}</span>
                      <BookOpen className="w-4 h-4" />
                    </div>

                    <div className="my-2 flex-1 rounded-lg overflow-hidden border border-[#F5D08A]/25 bg-black/25">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={bookMeta.coverSrc}
                        alt={`Capa de ${bookMeta.bookTitle}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div>
                      <p className="font-display font-bold text-base leading-tight text-[#FAF6EE]">
                        {bookMeta.bookTitle}
                      </p>
                      <p className="font-mono text-[10px] text-[#F5D08A] mt-0.5">
                        {bookMeta.author} · Clique para abrir →
                      </p>
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 09 — ARTE GENERATIVA & INSTALAÇÕES: Cards Cinéticos Orgânicos + Mesa Tátil Draggable */}
      <section
        id="arte-generativa"
        className="relative py-24 md:py-32 px-5 md:px-10 border-b border-[#1A1715]/10"
      >
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-col gap-5">
            <div className="space-y-3 max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span
                  className="px-3 py-1 rounded-full text-[#FAF6EE]"
                  style={{ backgroundColor: generativa.accent }}
                >
                  Capítulo {generativa.index}
                </span>
                <span className="text-[#5A524B]">Aquarela: {generativa.washLabel}</span>
              </div>
              <BlurText
                text={generativa.name}
                animateBy="words"
                direction="bottom"
                delay={35}
                className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.02] uppercase tracking-tight text-[#1A1715]"
              />
              <p className="font-serif italic text-2xl text-[#5A524B]">{generativa.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {genWorks.map((w) => (
                <Link
                  key={w.slug}
                  href={`/acervo/${w.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 hover:bg-[#1D7A82] hover:text-[#FAF6EE] border border-[#1A1715]/15 font-mono text-[10px] uppercase tracking-[0.15em] text-[#1A1715] transition-colors cursor-pointer"
                >
                  <span>{w.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Kinetic Morphing Blob + Conic Prism Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-5">
              {generativa.showcaseImages.map((img, i) => {
                const linkedWork =
                  getArtworkBySlug(img.artworkSlug) ?? genWorks[i % genWorks.length];
                const isHovered = hoveredGenIdx === i;

                return (
                  <motion.div
                    key={img.src}
                    onMouseEnter={() => setHoveredGenIdx(i)}
                    onMouseLeave={() => setHoveredGenIdx(null)}
                    whileHover={{ x: 10, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    className="relative p-[2px] rounded-3xl overflow-hidden shadow-lg"
                  >
                    {/* Rotating Conic Prism Aura Border */}
                    <motion.div
                      aria-hidden="true"
                      animate={{ rotate: isHovered ? 360 : 0 }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                      className="absolute -inset-24 opacity-70"
                      style={{
                        background:
                          'conic-gradient(from 0deg, #1D7A82, #D94E28, #B58428, #7A3E65, #1D7A82)',
                      }}
                    />

                    <Link
                      href={`/acervo/${linkedWork.slug}`}
                      onMouseEnter={() => setCursorLabel('ALGORITMO')}
                      onMouseLeave={() => setCursorLabel(null)}
                      className="relative z-10 flex items-center gap-4 rounded-[22px] bg-[#FAF6EE]/95 backdrop-blur-md p-3.5 cursor-pointer overflow-hidden"
                    >
                      {/* Morphing organic blob shape on image */}
                      <motion.div
                        animate={{
                          borderRadius: isHovered
                            ? ['38% 62% 55% 45% / 45% 38% 62% 55%', '58% 42% 38% 62% / 55% 60% 40% 45%']
                            : '18px',
                          rotate: isHovered ? [0, 3, -2, 0] : 0,
                        }}
                        transition={{ duration: 2.6, repeat: isHovered ? Infinity : 0, repeatType: 'mirror' }}
                        className="w-28 h-24 sm:w-36 sm:h-28 overflow-hidden shrink-0 border border-[#1D7A82]/30"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={img.caption}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 scale-105"
                        />
                      </motion.div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-[#1D7A82]" />
                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#1D7A82]">
                            {img.tag}
                          </span>
                        </div>
                        <p className="font-display font-bold text-base md:text-lg text-[#1A1715] mt-1 leading-snug">
                          {img.caption}
                        </p>
                        <motion.div
                          initial={false}
                          animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
                          className="overflow-hidden"
                        >
                          <p className="font-mono text-[10px] text-[#5A524B] pt-1.5">
                            {linkedWork.innovationLeap}
                          </p>
                        </motion.div>
                      </div>

                      <ArrowUpRight className="w-4 h-4 text-[#1D7A82] shrink-0" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Interactive GSAP Draggable Table */}
            <div className="lg:col-span-7 ars-paper-card rounded-3xl p-5 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1D7A82]">
                  GSAP Draggable + Inércia // Mesa de Curadoria
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#5A524B]">
                    <Hand className="w-3.5 h-3.5 text-[#D94E28]" />
                    <span>Arraste e organize as pranchas</span>
                  </span>
                  <button
                    type="button"
                    onClick={resetDraggableDeck}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#1A1715]/15 bg-white/80 hover:bg-[#1D7A82] hover:text-[#FAF6EE] font-mono text-[9px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reorganizar</span>
                  </button>
                </div>
              </div>

              <div
                ref={deckBoundsRef}
                className="relative h-[380px] rounded-2xl border border-dashed border-[#1A1715]/20 bg-white/55 overflow-hidden select-none"
              >
                {ARTWORKS.filter((w) => w.featured)
                  .slice(0, 5)
                  .map((work, i) => (
                    <div
                      key={work.slug}
                      className="gen-draggable-card absolute w-48 sm:w-56 rounded-2xl border border-[#1A1715]/15 bg-[#FFFDF8] p-2.5 shadow-xl cursor-grab active:cursor-grabbing"
                      style={{
                        left: `${6 + i * 14}%`,
                        top: `${12 + (i % 2) * 20}%`,
                        transform: `rotate(${(i - 2) * 5}deg)`,
                      }}
                    >
                      <div className="aspect-[4/3] rounded-xl overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={work.imageSrc}
                          alt={work.imageAlt}
                          className="w-full h-full object-cover pointer-events-none"
                        />
                      </div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#1D7A82] mt-2">
                        {work.catalogCode}
                      </p>
                      <p className="font-display font-bold text-xs text-[#1A1715] mt-0.5 leading-snug">
                        {work.title}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
