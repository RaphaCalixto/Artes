'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Trash2, X } from 'lucide-react';
import { ARTWORKS, getDisciplineById } from '@/data/artworks';
import { useCollection } from '@/lib/collection-context';
import { ArtworkVisual } from '@/components/ArtworkVisual';

export function CollectionDrawer() {
  const { savedSlugs, drawerOpen, setDrawerOpen, toggleSaved, clearSaved } = useCollection();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, setDrawerOpen]);

  const savedArtworks = ARTWORKS.filter((item) => savedSlugs.includes(item.slug));

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-[70] bg-[#1A1715]/35 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            key="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            aria-label="Coleção Pessoal"
            className="fixed top-0 right-0 bottom-0 z-[80] w-full max-w-md bg-[#FAF6EE] text-[#1A1715] border-l border-[#1A1715]/15 flex flex-col shadow-2xl"
          >
            <div className="p-6 border-b border-[#1A1715]/12 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D94E28]">
                  Curadoria Pessoal (Local)
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1A1715] mt-1">
                  Sua Coleção ({savedArtworks.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Fechar coleção"
                className="w-10 h-10 rounded-full border border-[#1A1715]/20 flex items-center justify-center text-[#1A1715] hover:bg-[#1A1715] hover:text-[#FAF6EE] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {savedArtworks.length === 0 ? (
                <div className="py-16 text-center space-y-3 border border-dashed border-[#1A1715]/20 rounded-2xl p-6 bg-white/50">
                  <p className="font-serif italic text-2xl text-[#1A1715]">
                    Nenhuma obra catalogada ainda.
                  </p>
                  <p className="text-sm text-[#5A524B]">
                    Explore os capítulos de Pintura, 3D, Games, Música, Animes, Filmes, Séries, Livros e Arte Generativa e salve suas favoritas.
                  </p>
                  <Link
                    href="/acervo"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-full bg-[#D94E28] text-[#FAF6EE] font-mono text-[11px] uppercase tracking-[0.16em]"
                  >
                    Explorar Acervo
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                savedArtworks.map((work) => {
                  const discipline = getDisciplineById(work.discipline);
                  return (
                    <div
                      key={work.slug}
                      className="group border border-[#1A1715]/12 bg-white/75 rounded-xl p-3 flex gap-3.5 items-center hover:border-[#D94E28]/40 transition-colors"
                    >
                      <ArtworkVisual artwork={work} compact className="w-20 h-20 rounded-lg shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E5A7A]">
                          {discipline.shortName} · {work.catalogCode}
                        </p>
                        <Link
                          href={`/acervo/${work.slug}`}
                          onClick={() => setDrawerOpen(false)}
                          className="font-display font-semibold text-base text-[#1A1715] hover:text-[#D94E28] transition-colors block truncate mt-0.5 cursor-pointer"
                        >
                          {work.title}
                        </Link>
                        <p className="text-xs text-[#5A524B] truncate">{work.era}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSaved(work.slug)}
                        aria-label={`Remover ${work.title} da coleção`}
                        className="w-9 h-9 rounded-full border border-[#1A1715]/15 flex items-center justify-center text-[#5A524B] hover:text-[#D94E28] hover:border-[#D94E28] transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="p-6 border-t border-[#1A1715]/12 flex items-center justify-between gap-3">
              {savedArtworks.length > 0 && (
                <button
                  type="button"
                  onClick={clearSaved}
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A524B] hover:text-[#D94E28] transition-colors cursor-pointer"
                >
                  Limpar lista
                </button>
              )}
              <Link
                href="/acervo"
                onClick={() => setDrawerOpen(false)}
                className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A1715] text-[#FAF6EE] hover:bg-[#D94E28] transition-colors font-mono text-[11px] uppercase tracking-[0.16em] font-medium cursor-pointer"
              >
                Ver Acervo Completo
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
