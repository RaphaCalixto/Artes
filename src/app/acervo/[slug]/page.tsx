import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ARTWORKS, getArtworkBySlug, getDisciplineById } from '@/data/artworks';
import { ArtworkDetailClient } from '@/components/ArtworkDetailClient';

export function generateStaticParams() {
  return ARTWORKS.map((work) => ({ slug: work.slug }));
}

async function ArtworkDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getArtworkBySlug(slug);

  if (!work) {
    notFound();
  }

  const discipline = getDisciplineById(work.discipline);

  // Other works strictly within the same discipline (excluding the current artwork so nothing is redundant!)
  const sameDiscipline = ARTWORKS.filter(
    (item) => item.discipline === work.discipline && item.slug !== work.slug
  );

  // Cross-discipline inspirations (excluding both current work and same-discipline cards so there is zero duplication)
  const related = ARTWORKS.filter(
    (item) => item.discipline !== work.discipline && item.featured
  ).slice(0, 3);

  return (
    <ArtworkDetailClient
      work={work}
      discipline={discipline}
      sameDiscipline={sameDiscipline}
      related={related}
    />
  );
}

export default function ArtworkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF6EE] text-[#1A1715] flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em]">
          Carregando Dossiê Curatorial...
        </div>
      }
    >
      <ArtworkDetailLoader params={params} />
    </Suspense>
  );
}
