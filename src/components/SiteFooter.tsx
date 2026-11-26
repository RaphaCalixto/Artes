'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Bookmark } from 'lucide-react';
import { DISCIPLINES } from '@/data/artworks';
import Magnet from '@/components/reactbits/Magnet/Magnet';
import { useCollection } from '@/lib/collection-context';

export function SiteFooter() {
  const { setDrawerOpen, savedSlugs } = useCollection();

  return (
    <footer className="relative border-t border-[#1A1715]/12 bg-[#F4ECE0]/85 backdrop-blur-md text-[#1A1715] pt-24 pb-12 px-5 md:px-10">
      <div className="max-w-[1440px] mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-[#1A1715]/12 pb-16">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D94E28]">
              Encerramento Curatorial // Ars Nova
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-7xl uppercase tracking-tight leading-[0.95]">
              A ferramenta evolui.{' '}
              <span className="font-serif italic font-normal text-[#1E5A7A]">
                O espanto permanece humano.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <Magnet padding={40} magnetStrength={4} scale={1.03}>
              <Link
                href="/acervo"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1A1715] text-[#FAF6EE] hover:bg-[#D94E28] transition-colors font-mono text-xs uppercase tracking-[0.16em] font-medium cursor-pointer"
              >
                <span>Acervo Completo</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Magnet>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#1A1715]/25 bg-white/60 text-[#1A1715] hover:border-[#D94E28] hover:text-[#D94E28] transition-colors font-mono text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              <Bookmark className="w-4 h-4" />
              <span>Coleção ({savedSlugs.length})</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-display font-bold text-xl tracking-[0.12em] uppercase">
              ARS NOVA
            </p>
            <p className="text-sm text-[#5A524B] leading-relaxed max-w-sm">
              Enciclopédia visual em papel aquarelado dedicada à convergência entre expressão artística e inovação tecnológica em nove linguagens essenciais.
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5A524B] mb-4">
              Capítulos na Exposição
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {DISCIPLINES.map((d) => (
                <Link
                  key={d.id}
                  href={`/#${d.id}`}
                  className="text-xs text-[#1A1715]/80 hover:text-[#D94E28] transition-colors cursor-pointer"
                >
                  {d.index} · {d.shortName}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5A524B] mb-4">
              Motores &amp; Skills
            </p>
            <ul className="space-y-1.5 font-mono text-[11px] text-[#5A524B]">
              <li>Next.js App Router + TypeScript</li>
              <li>GSAP (ScrollTrigger · SplitText · Flip · Draggable)</li>
              <li>Framer Motion + Aquarela Contínua</li>
              <li>Three.js / R3F + Canvas 2D Web Audio</li>
              <li>Remotion Player + React Bits</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1A1715]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A524B]">
          <span>ARS NOVA // GALERIA AQUARELA DIGITAL</span>
          <span>CONCEBIDO PARA EXPLORAÇÃO MULTISENSORIAL</span>
        </div>
      </div>
    </footer>
  );
}
