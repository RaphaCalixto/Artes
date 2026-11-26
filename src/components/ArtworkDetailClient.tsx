'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  Sparkles,
} from 'lucide-react';
import { type ArtworkEntry, type DisciplineMeta } from '@/data/artworks';
import { ArtworkVisual } from '@/components/ArtworkVisual';
import { SiteFooter } from '@/components/SiteFooter';
import { useCollection } from '@/lib/collection-context';
import BlurText from '@/components/reactbits/BlurText/BlurText';

interface ArtworkDetailClientProps {
  work: ArtworkEntry;
  discipline: DisciplineMeta;
  sameDiscipline: ArtworkEntry[];
  related: ArtworkEntry[];
}

export function ArtworkDetailClient({
  work,
  discipline,
  sameDiscipline,
  related,
}: ArtworkDetailClientProps) {
  const { isSaved, toggleSaved } = useCollection();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const saved = isSaved(work.slug);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <main className="min-h-screen text-[#1A1715] pt-28">
      <article className="px-5 md:px-10 pb-24">
        <div className="max-w-[1440px] mx-auto space-y-12">
          {/* Top breadcrumb + back to chapter + save */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={`/#${work.discipline}`}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#5A524B] hover:text-[#1A1715] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar para {discipline.shortName}</span>
              </Link>
              <span className="text-[#5A524B]/40">|</span>
              <Link
                href="/acervo"
                className="font-mono text-xs uppercase tracking-[0.18em] text-[#D94E28] hover:text-[#1A1715] transition-colors cursor-pointer"
              >
                Catálogo Completo
              </Link>
            </div>

            <button
              type="button"
              onClick={() => toggleSaved(work.slug)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                saved
                  ? 'bg-[#1A1715] text-[#FAF6EE]'
                  : 'border border-[#1A1715]/25 bg-white/75 text-[#1A1715] hover:border-[#D94E28]'
              }`}
            >
              {saved ? (
                <BookmarkCheck className="w-4 h-4" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
              <span>{saved ? 'Salvo na sua Coleção' : 'Salvar na Coleção'}</span>
            </button>
          </div>

          {/* Editorial Title Block */}
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#1A1715]/12 pb-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="text-[#D94E28]">{work.catalogCode}</span>
                <span className="text-[#5A524B]">·</span>
                <span style={{ color: discipline.accent }}>{discipline.name}</span>
                <span className="text-[#5A524B]">·</span>
                <span className="text-[#5A524B]">{work.yearLabel}</span>
              </div>

              <BlurText
                text={work.title}
                animateBy="words"
                direction="bottom"
                delay={35}
                className="font-display font-extrabold text-4xl sm:text-5xl md:text-7xl uppercase tracking-tight leading-[0.96] text-[#1A1715]"
              />

              <p className="font-serif italic text-2xl md:text-3xl text-[#5A524B] pt-1">
                {work.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3 ars-paper-card rounded-2xl p-4">
              {(
                [
                  { label: 'Design', value: work.awwwardsScore.design },
                  { label: 'Usabilidade', value: work.awwwardsScore.usability },
                  { label: 'Criatividade', value: work.awwwardsScore.creativity },
                  { label: 'Conteúdo', value: work.awwwardsScore.content },
                ] as const
              ).map((score) => (
                <div key={score.label} className="p-2.5 border border-[#1A1715]/10 rounded-xl bg-white/80">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#5A524B] block">
                    {score.label}
                  </span>
                  <span className="font-display font-bold text-2xl text-[#1A1715]">
                    {score.value}
                  </span>
                </div>
              ))}
            </div>
          </header>

          {/* Visual KPI Strip: IMDb/Rating, Vendas, Prêmios, Marcos — Scannable at a glance */}
          <section aria-label="Números e Impacto da Obra" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {work.impactStats.map((stat, idx) => (
              <div
                key={stat.label}
                className="ars-paper-card rounded-2xl p-4 md:p-5 flex flex-col justify-between gap-1.5 border-l-4"
                style={{ borderLeftColor: idx % 2 === 0 ? discipline.accent : '#1E5A7A' }}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A524B]">
                  {stat.label}
                </span>
                <p className="font-display font-extrabold text-xl md:text-2xl text-[#1A1715] leading-tight">
                  {stat.value}
                </p>
              </div>
            ))}
          </section>

          {/* Hero Image + Technical Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="rounded-3xl overflow-hidden border-2 border-white shadow-2xl">
                <ArtworkVisual artwork={work} className="w-full h-[320px] sm:h-[440px] md:h-[520px]" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5A524B]">
                  Paleta da Obra (clique para copiar HEX)
                </span>
                <div className="flex flex-wrap gap-2">
                  {work.palette.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => handleCopyHex(hex)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1A1715]/15 bg-white/80 hover:border-[#D94E28] transition-colors font-mono text-[11px] text-[#1A1715] cursor-pointer"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: hex }}
                      />
                      <span>{hex}</span>
                      {copiedHex === hex ? (
                        <Check className="w-3 h-3 text-[#2F6B55]" />
                      ) : (
                        <Copy className="w-3 h-3 text-[#5A524B]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 ars-paper-card rounded-3xl p-6 space-y-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D94E28]">
                  Salto de Inovação
                </p>
                <p className="text-base text-[#1A1715] font-medium mt-1.5 leading-relaxed">
                  {work.innovationLeap}
                </p>
              </div>

              <div className="border-t border-[#1A1715]/10 pt-5 space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1E5A7A]">
                  Ficha Técnica &amp; Arquitetura
                </p>
                <dl className="space-y-3.5">
                  {work.technicalSpecs.map((spec) => (
                    <div key={spec.label} className="border-b border-[#1A1715]/8 pb-2.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A524B]">
                        {spec.label}
                      </dt>
                      <dd className="text-sm text-[#1A1715] mt-0.5">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border-t border-[#1A1715]/10 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A524B]">
                  Criadores / Movimento
                </p>
                <p className="text-sm text-[#1A1715] mt-1">{work.creatorOrMovement}</p>
              </div>
            </aside>
          </div>

          {/* Concise Visual Cards for Importance, Awards & History (no tiring wall of text) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
            <div className="lg:col-span-5 ars-paper-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D94E28]">
                <Sparkles className="w-4 h-4" />
                <span>História &amp; Contexto</span>
              </div>
              <p className="text-lg md:text-xl text-[#1A1715] leading-relaxed font-serif">
                {work.summary}
              </p>
              <div className="space-y-3 text-sm md:text-base text-[#5A524B] leading-relaxed pt-2 border-t border-[#1A1715]/10">
                {work.editorialEssay.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-4">
              {work.importanceHighlights.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-[#FFFDF8] rounded-3xl border border-[#1A1715]/12 p-5 shadow-md flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[#FAF6EE]"
                      style={{ backgroundColor: discipline.accent }}
                    >
                      <Award className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A524B]">
                      Pilar 0{idx + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#1A1715] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5A524B] mt-2 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Clickable Same-Discipline Works (strictly EXCLUDES the current work to avoid redundancy!) */}
          {sameDiscipline.length > 0 && (
            <section className="pt-8 border-t border-[#1A1715]/12 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5A524B]">
                    Continue em {discipline.shortName}
                  </p>
                  <h2 className="font-display font-bold text-2xl md:text-3xl uppercase text-[#1A1715] mt-1">
                    Outras Obras de {discipline.shortName}
                  </h2>
                </div>
                <Link
                  href={`/acervo?disciplina=${work.discipline}`}
                  className="font-mono text-xs uppercase tracking-[0.16em] text-[#D94E28] hover:text-[#1A1715] transition-colors cursor-pointer"
                >
                  Filtrar {discipline.shortName} →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sameDiscipline.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/acervo/${other.slug}`}
                    className="group bg-[#FFFDF8] p-3.5 rounded-3xl border border-[#1A1715]/12 shadow-md hover:border-[#D94E28] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] rounded-2xl overflow-hidden">
                        <ArtworkVisual artwork={other} compact className="w-full h-full" />
                      </div>
                      <p
                        className="font-mono text-[10px] uppercase tracking-[0.16em] mt-3.5"
                        style={{ color: discipline.accent }}
                      >
                        {other.catalogCode} · {other.yearLabel}
                      </p>
                      <h3 className="font-display font-bold text-lg text-[#1A1715] group-hover:text-[#D94E28] transition-colors mt-1">
                        {other.title}
                      </h3>
                      <p className="text-xs text-[#5A524B] mt-1 line-clamp-2">{other.summary}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#1A1715]/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#1A1715]">
                      <span>Abrir Dossiê</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D94E28] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Cross-Discipline Related Works */}
          <section className="pt-10 border-t border-[#1A1715]/12 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-2xl md:text-3xl uppercase">
                Conexões em Outras Artes
              </h2>
              <Link
                href="/acervo"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#1E5A7A] hover:text-[#1A1715] transition-colors cursor-pointer"
              >
                Explorar Todo o Acervo →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/acervo/${rel.slug}`}
                  className="group ars-paper-card rounded-3xl p-4 hover:border-[#D94E28]/50 transition-colors cursor-pointer"
                >
                  <ArtworkVisual artwork={rel} compact className="w-full h-44 rounded-2xl" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1E5A7A] mt-4">
                    {rel.catalogCode}
                  </p>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <h3 className="font-display font-bold text-lg text-[#1A1715] group-hover:text-[#D94E28] transition-colors">
                      {rel.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#5A524B] shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
