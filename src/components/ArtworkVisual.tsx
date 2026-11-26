'use client';

import React from 'react';
import type { ArtworkEntry } from '@/data/artworks';

interface ArtworkVisualProps {
  artwork: ArtworkEntry;
  className?: string;
  compact?: boolean;
}

export function ArtworkVisual({ artwork, className = '', compact = false }: ArtworkVisualProps) {
  return (
    <div
      className={`relative overflow-hidden select-none bg-[#EFE8DA] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={artwork.imageSrc}
        alt={artwork.imageAlt}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />

      {/* Soft luminous watercolor edge wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(250,246,238,0.04) 0%, rgba(26,23,21,0) 55%, rgba(26,23,21,0.48) 100%)',
        }}
      />

      {!compact && (
        <span className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#FAF6EE]/85 backdrop-blur-sm border border-[#1A1715]/15 font-mono text-[10px] uppercase tracking-[0.18em] text-[#1A1715]">
          {artwork.catalogCode}
        </span>
      )}
    </div>
  );
}
