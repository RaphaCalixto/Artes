'use client';

import React, { Suspense, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, Bookmark, BookmarkCheck, Search, X } from 'lucide-react';
import {
  ARTWORKS,
  DISCIPLINES,
  getDisciplineById,
  type DisciplineId,
} from '@/data/artworks';
import { ArtworkVisual } from '@/components/ArtworkVisual';
import SpotlightCard from '@/components/reactbits/SpotlightCard/SpotlightCard';
import { SiteFooter } from '@/components/SiteFooter';
import { useCollection } from '@/lib/collection-context';
import { ensureGsapRegistered, Flip } from '@/lib/gsap';

function AcervoCatalogContent() {
  const searchParams = useSearchParams();
  const initialDiscipline = searchParams.get('disciplina') as DisciplineId | null;
  const validInitial =
    initialDiscipline && DISCIPLINES.some((d) => d.id === initialDiscipline)
      ? initialDiscipline
      : 'all';

  const [selected, setSelected] = useState<'all' | DisciplineId>(validInitial);
  const [query, setQuery] = useState('');
  const gridRef = useRef<HTMLDivElement>(null);
  const { isSaved, toggleSaved, setCursorLabel } = useCollection();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTWORKS.filter((item) => {
      const matchesDiscipline = selected === 'all' || item.discipline === selected;
      if (!matchesDiscipline) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.creatorOrMovement.toLowerCase().includes(q) ||
        item.era.toLowerCase().includes(q) ||
        item.innovationLeap.toLowerCase().includes(q)
      );
    });
  }, [query, selected]);

  const handleSelectDiscipline = (next: 'all' | DisciplineId) => {
    if (next === selected) return;
    ensureGsapRegistered();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const container = gridRef.current;

    if (!reduced && container) {
      const state = Flip.getState(container.querySelectorAll('.acervo-card'));
      setSelected(next);
      window.requestAnimationFrame(() => {
        Flip.from(state, { duration: 0.5, ease: 'power3.out', stagger: 0.025 });
      });
    } else {
      setSelected(next);
    }
  };

  return (
    <main className="min-h-screen text-[#1A1715] pt-28">
      <section className="px-5 md:px-10 pb-14 border-b border-[#1A1715]/12">
        <div className="max-w-[1440px] mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D94E28]">
                Catálogo Enciclopédico // {ARTWORKS.length} Dossiês Ilustrados
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-7xl uppercase tracking-tight">
                Acervo de{' '}
                <span className="font-serif italic font-normal text-[#1E5A7A]">
                  Arte &amp; Inovação
                </span>
              </h1>
            </div>

            <div className="w-full lg:w-96 relative">
              <Search className="w-4 h-4 text-[#5A524B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por anime, 3D, pintura, cinema..."
                aria-label="Buscar obras no acervo"
                className="w-full rounded-full bg-white/85 border border-[#1A1715]/15 pl-11 pr-10 py-3 text-sm text-[#1A1715] placeholder:text-[#5A524B]/70 focus:outline-none focus:border-[#D94E28] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Limpar busca"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A524B] hover:text-[#1A1715] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectDiscipline('all')}
              className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                selected === 'all'
                  ? 'bg-[#1A1715] text-[#FAF6EE]'
                  : 'bg-white/75 border border-[#1A1715]/12 text-[#5A524B] hover:text-[#1A1715]'
              }`}
            >
              Todas ({ARTWORKS.length})
            </button>
            {DISCIPLINES.map((d) => {
              const count = ARTWORKS.filter((a) => a.discipline === d.id).length;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleSelectDiscipline(d.id)}
                  className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                    selected === d.id
                      ? 'bg-[#D94E28] text-[#FAF6EE]'
                      : 'bg-white/75 border border-[#1A1715]/12 text-[#5A524B] hover:text-[#1A1715]'
                  }`}
                >
                  {d.index} · {d.shortName} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 md:px-10 py-16">
        <div className="max-w-[1440px] mx-auto">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#1A1715]/20 bg-white/60 p-16 text-center space-y-3">
              <p className="font-serif italic text-3xl text-[#1A1715]">
                Nenhum dossiê encontrado para &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelected('all');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D94E28] text-[#FAF6EE] font-mono text-xs uppercase tracking-[0.16em] cursor-pointer"
              >
                Restaurar filtros
              </button>
            </div>
          ) : (
            <div
              ref={gridRef}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7"
            >
              {filtered.map((work) => {
                const disc = getDisciplineById(work.discipline);
                const saved = isSaved(work.slug);
                return (
                  <SpotlightCard
                    key={work.slug}
                    theme="light"
                    spotlightColor={disc.accent}
                    intensity={0.2}
                    borderGlow={0.6}
                    className="acervo-card rounded-3xl border border-[#1A1715]/12 bg-white/80 backdrop-blur-md p-5 flex flex-col justify-between shadow-lg"
                  >
                    <div>
                      <Link
                        href={`/acervo/${work.slug}`}
                        onMouseEnter={() => setCursorLabel('ABRIR')}
                        onMouseLeave={() => setCursorLabel(null)}
                        className="group block rounded-2xl overflow-hidden cursor-pointer"
                      >
                        <ArtworkVisual artwork={work} className="w-full h-56" />
                      </Link>

                      <div className="mt-5 space-y-2">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                          <span style={{ color: disc.accent }}>{disc.name}</span>
                          <span className="text-[#5A524B]">{work.yearLabel}</span>
                        </div>
                        <Link
                          href={`/acervo/${work.slug}`}
                          className="block font-display font-bold text-2xl text-[#1A1715] hover:text-[#D94E28] transition-colors cursor-pointer"
                        >
                          {work.title}
                        </Link>
                        <p className="text-sm text-[#5A524B] leading-relaxed">
                          {work.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#1A1715]/10 flex items-center justify-between">
                      <Link
                        href={`/acervo/${work.slug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#1A1715] hover:text-[#D94E28] transition-colors cursor-pointer"
                      >
                        <span>Abrir Análise</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => toggleSaved(work.slug)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                          saved
                            ? 'bg-[#1A1715] text-[#FAF6EE]'
                            : 'border border-[#1A1715]/15 text-[#5A524B] hover:text-[#1A1715]'
                        }`}
                      >
                        {saved ? (
                          <BookmarkCheck className="w-3.5 h-3.5" />
                        ) : (
                          <Bookmark className="w-3.5 h-3.5" />
                        )}
                        <span>{saved ? 'Na Coleção' : 'Salvar'}</span>
                      </button>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

export default function AcervoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF6EE] text-[#1A1715] flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em]">
          Carregando Acervo Ars Nova...
        </div>
      }
    >
      <AcervoCatalogContent />
    </Suspense>
  );
}
