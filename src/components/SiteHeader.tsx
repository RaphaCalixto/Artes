'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bookmark, Compass, Sparkles } from 'lucide-react';
import Magnet from '@/components/reactbits/Magnet/Magnet';
import { useCollection } from '@/lib/collection-context';

const NAV_ITEMS = [
  { href: '/', label: 'Exposição' },
  { href: '/#pintura', label: 'Pintura & 3D' },
  { href: '/#animes', label: 'Animes & Games' },
  { href: '/#filmes', label: 'Cinema & Séries' },
  { href: '/acervo', label: 'Acervo Completo' },
];

function DesktopNavLinks() {
  const pathname = usePathname();
  return (
    <nav className="hidden lg:flex items-center gap-6" aria-label="Navegação principal">
      {NAV_ITEMS.map((item) => {
        const active =
          item.href === '/'
            ? pathname === '/'
            : item.href === '/acervo' && pathname.startsWith('/acervo');
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`font-mono text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
              active
                ? 'text-[#D94E28] font-medium'
                : 'text-[#1A1715]/70 hover:text-[#1A1715]'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteHeader() {
  const { savedSlugs, setDrawerOpen, setCursorLabel } = useCollection();

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 md:px-8 pt-4 pointer-events-none">
      <div className="max-w-[1440px] mx-auto ars-glass rounded-full px-4 md:px-6 py-2.5 flex items-center justify-between pointer-events-auto">
        <Link
          href="/"
          className="flex items-center gap-3 group cursor-pointer"
          onMouseEnter={() => setCursorLabel('INÍCIO')}
          onMouseLeave={() => setCursorLabel(null)}
        >
          <span className="w-7 h-7 rounded-full border border-[#1A1715]/20 flex items-center justify-center bg-[#D94E28]/15 group-hover:bg-[#D94E28] group-hover:text-[#FAF6EE] transition-colors duration-300 text-[#D94E28]">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold tracking-[0.14em] text-xs md:text-sm uppercase text-[#1A1715]">
              ARS NOVA
            </span>
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#5A524B] hidden sm:block">
              ARTE & INOVAÇÃO
            </span>
          </div>
        </Link>

        <Suspense
          fallback={
            <nav className="hidden lg:flex items-center gap-6" aria-hidden="true">
              {NAV_ITEMS.map((item) => (
                <span
                  key={item.href}
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1A1715]/60"
                >
                  {item.label}
                </span>
              ))}
            </nav>
          }
        >
          <DesktopNavLinks />
        </Suspense>

        <div className="flex items-center gap-2 md:gap-3">
          <Link
            href="/acervo"
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#1A1715]/20 font-mono text-[10px] uppercase tracking-[0.16em] text-[#1A1715] hover:border-[#D94E28] transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Acervo</span>
          </Link>

          <Magnet padding={40} magnetStrength={4} scale={1.03}>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              onMouseEnter={() => setCursorLabel('COLEÇÃO')}
              onMouseLeave={() => setCursorLabel(null)}
              aria-label={`Abrir minha coleção (${savedSlugs.length} obras salvas)`}
              className="inline-flex items-center gap-2 px-3.5 md:px-4 py-1.5 rounded-full bg-[#1A1715] text-[#FAF6EE] hover:bg-[#D94E28] transition-colors duration-300 font-mono text-[11px] uppercase tracking-[0.16em] font-medium cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Coleção</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#FAF6EE] text-[#1A1715] text-[10px] tabular-nums">
                {savedSlugs.length}
              </span>
            </button>
          </Magnet>
        </div>
      </div>
    </header>
  );
}
