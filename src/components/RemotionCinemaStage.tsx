'use client';

import React, { useMemo, useState } from 'react';
import { Player } from '@remotion/player';
import { Clapperboard, Film, Tv } from 'lucide-react';
import {
  ArtManifestoVideo,
  type ManifestoVideoProps,
} from '@/remotion/ArtManifestoVideo';

interface Preset {
  id: string;
  label: string;
  icon: React.ReactNode;
  props: ManifestoVideoProps;
}

const PRESETS: Preset[] = [
  {
    id: 'anime',
    label: 'Sakuga 12 fps',
    icon: <Clapperboard className="w-3.5 h-3.5" />,
    props: {
      chapterLabel: 'CAPÍTULO ANIME // SAKUGA',
      headline: 'A Poética do Impact Frame',
      subline: 'Cadência assimétrica em 12 fps que transforma energia em desenho vivo.',
      accentColor: '#B8426B',
      cadenceMode: 'sakuga-12',
    },
  },
  {
    id: 'cinema',
    label: 'Cinema 24 fps',
    icon: <Film className="w-3.5 h-3.5" />,
    props: {
      chapterLabel: 'CAPÍTULO CINEMA // ÓTICA',
      headline: 'Luz Esculpida em 24 Quadros',
      subline: 'Lentes anamórficas, color grading ACES e volumes LED em tempo real.',
      accentColor: '#D94E28',
      cadenceMode: 'cinema-24',
    },
  },
  {
    id: 'series',
    label: 'Title Design 30 fps',
    icon: <Tv className="w-3.5 h-3.5" />,
    props: {
      chapterLabel: 'CAPÍTULO SÉRIES // ABERTURAS',
      headline: 'Catedrais Episódicas Vivas',
      subline: 'Tipografia cinética e arquitetura narrativa frame a frame.',
      accentColor: '#1E5A7A',
      cadenceMode: 'serial-30',
    },
  },
];

export function RemotionCinemaStage() {
  const [activeId, setActiveId] = useState<string>('anime');
  const [customTitle, setCustomTitle] = useState('');

  const activePreset = useMemo(
    () => PRESETS.find((p) => p.id === activeId) ?? PRESETS[0],
    [activeId]
  );

  const inputProps: ManifestoVideoProps = useMemo(
    () => ({
      ...activePreset.props,
      headline: customTitle.trim() ? customTitle.trim() : activePreset.props.headline,
    }),
    [activePreset, customTitle]
  );

  return (
    <div className="ars-paper-card rounded-3xl p-4 md:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B8426B]">
            Remotion Player // Animação Determinística
          </p>
          <h4 className="font-display text-lg md:text-xl font-bold text-[#1A1715] mt-0.5">
            Teste a Cadência de Quadros Ao Vivo
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setActiveId(preset.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activeId === preset.id
                  ? 'bg-[#B8426B] text-[#FAF6EE]'
                  : 'bg-white/80 border border-[#1A1715]/12 text-[#5A524B] hover:text-[#1A1715]'
              }`}
            >
              {preset.icon}
              <span>{preset.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[#1A1715]/15 bg-[#0A0A0C] shadow-lg">
        <Player
          component={ArtManifestoVideo}
          inputProps={inputProps}
          durationInFrames={240}
          compositionWidth={1280}
          compositionHeight={720}
          fps={30}
          controls
          loop
          style={{ width: '100%', aspectRatio: '16 / 9' }}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <label className="flex-1 flex items-center gap-3 bg-white/85 border border-[#1A1715]/15 rounded-full px-4 py-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A524B] whitespace-nowrap">
            Título ao vivo:
          </span>
          <input
            type="text"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder="Personalize o frame em tempo real..."
            className="bg-transparent text-sm text-[#1A1715] placeholder:text-[#5A524B]/60 focus:outline-none w-full"
          />
        </label>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A524B]">
          240 frames · 30 fps
        </span>
      </div>
    </div>
  );
}
