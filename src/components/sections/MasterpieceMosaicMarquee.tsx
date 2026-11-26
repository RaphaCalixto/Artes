'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ScrollVelocity from '@/components/reactbits/ScrollVelocity/ScrollVelocity';

const ICONIC_WORKS = [
  // Animes (3)
  { src: '/images/icons/anime-dbz.jpg', title: 'Dragon Ball Z', tag: 'ANIME' },
  { src: '/images/icons/anime-naruto.jpg', title: 'Naruto Shippuden', tag: 'ANIME' },
  { src: '/images/icons/anime-spirited.jpg', title: 'A Viagem de Chihiro', tag: 'ANIME' },
  // Filmes (3)
  { src: '/images/icons/movie-avatar.jpg', title: 'Avatar', tag: 'FILME' },
  { src: '/images/icons/movie-avengers.jpg', title: 'Vingadores: Ultimato', tag: 'FILME' },
  { src: '/images/icons/movie-interstellar.jpg', title: 'Interestelar', tag: 'FILME' },
  // Séries (3)
  { src: '/images/icons/series-got.jpg', title: 'Game of Thrones', tag: 'SÉRIE' },
  { src: '/images/icons/series-breaking.jpg', title: 'Breaking Bad', tag: 'SÉRIE' },
  { src: '/images/icons/series-stranger.jpg', title: 'Stranger Things', tag: 'SÉRIE' },
  // Música (3)
  { src: '/images/icons/music-mj.jpg', title: 'Michael Jackson — Thriller', tag: 'MÚSICA' },
  { src: '/images/icons/music-beatles.jpg', title: 'The Beatles — Abbey Road', tag: 'MÚSICA' },
  { src: '/images/icons/music-mozart.jpg', title: 'W. A. Mozart', tag: 'MÚSICA' },
  // Livros (3)
  { src: '/images/icons/book-shakespeare.jpg', title: 'Shakespeare — Hamlet', tag: 'LIVRO' },
  { src: '/images/icons/book-quixote.jpg', title: 'Dom Quixote', tag: 'LIVRO' },
  { src: '/images/icons/book-1984.jpg', title: '1984 — George Orwell', tag: 'LIVRO' },
  // Games (3)
  { src: '/images/icons/game-zelda.jpg', title: 'The Legend of Zelda', tag: 'GAME' },
  { src: '/images/icons/game-gta.jpg', title: 'Grand Theft Auto V', tag: 'GAME' },
  { src: '/images/curated/game-arcade-1.jpg', title: 'Pac-Man Arcade', tag: 'GAME' },
];

const ROW_TOP = ICONIC_WORKS.slice(0, 9);
const ROW_BOTTOM = ICONIC_WORKS.slice(9, 18);

export function MasterpieceMosaicMarquee() {
  return (
    <section
      aria-label="Coletânea de grandes obras da história"
      className="relative py-16 md:py-24 border-b border-[#1A1715]/10 overflow-hidden"
    >
      {/* Background Mosaic of Iconic Masterpieces (drifting gently under watercolor veil) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-4 opacity-50"
      >
        {/* Row 1 drifting left */}
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="flex gap-4 w-max"
        >
          {[...ROW_TOP, ...ROW_TOP].map((item, idx) => (
            <div
              key={`top-${idx}`}
              className="relative w-36 h-48 sm:w-44 sm:h-56 rounded-xl overflow-hidden border border-white/70 shadow-md shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#1A1715]/80 text-[#FAF6EE] font-mono text-[8px] uppercase tracking-[0.14em]">
                {item.title}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Row 2 drifting right */}
        <motion.div
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
          className="flex gap-4 w-max"
        >
          {[...ROW_BOTTOM, ...ROW_BOTTOM].map((item, idx) => (
            <div
              key={`bot-${idx}`}
              className="relative w-36 h-48 sm:w-44 sm:h-56 rounded-xl overflow-hidden border border-white/70 shadow-md shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#1A1715]/80 text-[#FAF6EE] font-mono text-[8px] uppercase tracking-[0.14em]">
                {item.title}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Soft translucent watercolor veil so typography pops crisply over the artwork mosaic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(250,246,238,0.68) 0%, rgba(250,246,238,0.45) 50%, rgba(250,246,238,0.68) 100%)',
        }}
      />

      {/* Continuous ScrollVelocity Marquee (NEVER stops on hover) */}
      <div className="relative z-10 py-6">
        <ScrollVelocity
          texts={[
            'DRAGON BALL · NARUTO · CHIHIRO · AVATAR · VINGADORES · INTERESTELAR',
            'ZELDA · GTA · GAME OF THRONES · BREAKING BAD · MICHAEL JACKSON · SHAKESPEARE',
          ]}
          velocity={44}
          skewWithVelocity={0.5}
          outlineAlternate
          gap={48}
          pauseOnHover={false}
          color="#1A1715"
          className="font-display font-extrabold uppercase tracking-tight text-3xl sm:text-5xl md:text-6xl drop-shadow-[0_2px_10px_rgba(250,246,238,0.95)]"
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 pt-4 flex justify-center">
        <span className="px-4 py-1.5 rounded-full bg-[#FAF6EE]/85 border border-[#1A1715]/15 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.2em] text-[#1A1715]">
          Mural Vivo // 18 Obras Icônicas de Animes, Filmes, Séries, Música, Livros &amp; Games
        </span>
      </div>
    </section>
  );
}
