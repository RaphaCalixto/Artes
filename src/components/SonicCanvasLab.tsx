'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useMotionValue, useMotionValueEvent } from 'framer-motion';
import { Music2, Volume2, VolumeX, Waves } from 'lucide-react';

export type ArrangementId = 'barroco' | 'modular' | 'espacial';

interface TrackDef {
  id: string;
  label: string;
  instrument: string;
  // Frequencies in Hz for main melody + bass voice
  melody: number[];
  bass: number[];
  stepMs: number;
}

interface ArrangementDef {
  id: ArrangementId;
  label: string;
  accent: string;
  speedMult: number;
  desc: string;
}

export const MUSIC_TRACKS: TrackDef[] = [
  {
    id: 'piano',
    label: 'Piano Noturno (Lá Menor)',
    instrument: 'Piano Clássico',
    // Expressive romantic piano arpeggio (A3, C4, E4, B4, A4, E4, G4, D4, F4, A4, C5, B4, G#4, E4)
    melody: [220, 261.63, 329.63, 493.88, 440, 329.63, 392, 293.66, 349.23, 440, 523.25, 493.88, 415.3, 329.63],
    bass: [110, 110, 110, 110, 98, 98, 87.31, 87.31, 87.31, 87.31, 82.41, 82.41, 82.41, 82.41],
    stepMs: 280,
  },
  {
    id: 'violino',
    label: 'Violino & Cordas (Concerto)',
    instrument: 'Violino Clássico',
    // Lively Baroque violin motif in E minor / G major
    melody: [329.63, 392, 493.88, 493.88, 523.25, 493.88, 440, 392, 329.63, 369.99, 440, 493.88, 440, 392, 369.99, 329.63],
    bass: [164.81, 164.81, 196, 196, 130.81, 130.81, 146.83, 146.83, 164.81, 164.81, 146.83, 123.47, 130.81, 146.83, 123.47, 164.81],
    stepMs: 240,
  },
  {
    id: 'classico',
    label: 'Cravo & Órgão (Tocata em Ré)',
    instrument: 'Órgão / Cravo',
    // Classic Baroque toccata phrasing in D minor
    melody: [587.33, 523.25, 587.33, 440, 466.16, 440, 392, 349.23, 329.63, 349.23, 293.66, 277.18, 293.66, 349.23, 440, 587.33],
    bass: [146.83, 146.83, 146.83, 146.83, 116.54, 116.54, 98, 98, 110, 110, 146.83, 110, 146.83, 146.83, 110, 146.83],
    stepMs: 220,
  },
];

const ARRANGEMENTS: ArrangementDef[] = [
  { id: 'barroco', label: 'Polifonia Barroca', accent: '#B58428', speedMult: 1.0, desc: 'Contraponto acústico' },
  { id: 'modular', label: 'Synth Modular', accent: '#D94E28', speedMult: 0.78, desc: 'Arpejo analógico' },
  { id: 'espacial', label: 'Drone Atmos 360°', accent: '#1E5A7A', speedMult: 1.48, desc: 'Panorâmica espacial' },
];

interface SonicCanvasLabProps {
  selectedTrackIndex?: number;
  onSelectTrackIndex?: (idx: number) => void;
  playSignal?: number;
}

export function SonicCanvasLab({
  selectedTrackIndex = 0,
  onSelectTrackIndex,
  playSignal = 0,
}: SonicCanvasLabProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const seqTimerRef = useRef<number | null>(null);
  const stepCounterRef = useRef(0);
  const notePulseRef = useRef(0.4);

  const [arrangementId, setArrangementId] = useState<ArrangementId>('barroco');
  const [playing, setPlaying] = useState(false);

  const phase = useMotionValue(0);
  const intensity = useMotionValue(0.55);

  const track = MUSIC_TRACKS[selectedTrackIndex % MUSIC_TRACKS.length];
  const arrangement = ARRANGEMENTS.find((a) => a.id === arrangementId) ?? ARRANGEMENTS[0];
  const versionNumber = selectedTrackIndex * 3 + ARRANGEMENTS.findIndex((a) => a.id === arrangementId) + 1;

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const t = phase.get();
    const amp = intensity.get() * (0.75 + notePulseRef.current * 0.85);
    notePulseRef.current *= 0.94;

    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(26, 23, 21, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 56) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    const freqBias = selectedTrackIndex === 0 ? 0.008 : selectedTrackIndex === 1 ? 0.012 : 0.015;

    for (let layer = 0; layer < 4; layer++) {
      ctx.beginPath();
      const freq = freqBias + layer * 0.004;
      const layerAmp = (42 - layer * 7) * (playing ? 1.35 : 0.72) * amp;
      ctx.strokeStyle =
        layer === 0 ? arrangement.accent : `rgba(26, 23, 21, ${0.42 - layer * 0.08})`;
      ctx.lineWidth = layer === 0 ? 2.8 : 1.2;

      for (let x = 0; x <= w; x += 4) {
        const envelope = Math.sin((x / w) * Math.PI);
        const y =
          h / 2 +
          Math.sin(x * freq + t * (1 + layer * 0.35)) * layerAmp * envelope +
          Math.cos(x * freq * 2.2 - t * 0.85) * (layerAmp * 0.36) * envelope;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }, [arrangement.accent, intensity, phase, playing, selectedTrackIndex]);

  useMotionValueEvent(phase, 'change', drawCanvas);

  useEffect(() => {
    let rafId = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      drawCanvas();
      return;
    }

    const tick = () => {
      const speed = arrangementId === 'modular' ? 0.055 : arrangementId === 'espacial' ? 0.025 : 0.04;
      phase.set(phase.get() + speed * (playing ? 1.5 : 0.7));
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [arrangementId, drawCanvas, phase, playing]);

  const stopMusic = useCallback(() => {
    if (seqTimerRef.current !== null) {
      window.clearInterval(seqTimerRef.current);
      seqTimerRef.current = null;
    }
    setPlaying(false);
  }, []);

  const triggerMusicalNote = useCallback(
    (ctx: AudioContext, freq: number, bassFreq: number, stepIdx: number) => {
      const now = ctx.currentTime;
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(
        arrangementId === 'espacial' ? Math.sin(stepIdx * 0.6) * 0.75 : 0,
        now
      );

      const masterGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';

      // Shape timbre by Instrument (Track) + Style (Arrangement)
      const oscMain = ctx.createOscillator();
      const oscHarm = ctx.createOscillator();
      const oscBass = ctx.createOscillator();

      if (track.id === 'piano') {
        oscMain.type = arrangementId === 'modular' ? 'triangle' : 'sine';
        oscHarm.type = 'triangle';
        oscHarm.frequency.setValueAtTime(freq * 2, now);
        filter.frequency.setValueAtTime(arrangementId === 'espacial' ? 950 : 2400, now);
        filter.frequency.exponentialRampToValueAtTime(480, now + 0.55);

        masterGain.gain.setValueAtTime(0.001, now);
        masterGain.gain.linearRampToValueAtTime(0.14, now + 0.012);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + (arrangementId === 'espacial' ? 0.95 : 0.58));
      } else if (track.id === 'violino') {
        oscMain.type = arrangementId === 'espacial' ? 'triangle' : 'sawtooth';
        oscHarm.type = 'sine';
        oscHarm.frequency.setValueAtTime(freq, now);
        filter.frequency.setValueAtTime(arrangementId === 'modular' ? 2100 : 1650, now);

        // Vibrato LFO for realistic bowed string expressiveness
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(5.4, now);
        lfoGain.gain.setValueAtTime(4.5, now);
        lfo.connect(lfoGain);
        lfoGain.connect(oscMain.frequency);
        lfo.start(now);
        lfo.stop(now + 0.55);

        masterGain.gain.setValueAtTime(0.001, now);
        masterGain.gain.linearRampToValueAtTime(0.09, now + 0.075);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      } else {
        // Órgão & Cravo Clássico
        oscMain.type = arrangementId === 'barroco' ? 'square' : 'sawtooth';
        oscHarm.type = 'triangle';
        oscHarm.frequency.setValueAtTime(freq * 1.5, now); // Fifth harmonic organ pipe
        filter.frequency.setValueAtTime(arrangementId === 'espacial' ? 1100 : 2800, now);

        masterGain.gain.setValueAtTime(0.001, now);
        masterGain.gain.linearRampToValueAtTime(0.085, now + 0.015);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
      }

      oscMain.frequency.setValueAtTime(freq, now);

      const harmGain = ctx.createGain();
      harmGain.gain.value = 0.28;

      oscBass.type = arrangementId === 'modular' ? 'sawtooth' : 'sine';
      oscBass.frequency.setValueAtTime(bassFreq, now);
      const bassGain = ctx.createGain();
      bassGain.gain.value = stepIdx % 2 === 0 ? 0.35 : 0.14;

      oscMain.connect(filter);
      oscHarm.connect(harmGain);
      harmGain.connect(filter);
      oscBass.connect(bassGain);
      bassGain.connect(filter);

      filter.connect(masterGain);
      masterGain.connect(panner);
      panner.connect(ctx.destination);

      const dur = arrangementId === 'espacial' ? 0.95 : 0.55;
      oscMain.start(now);
      oscHarm.start(now);
      oscBass.start(now);
      oscMain.stop(now + dur);
      oscHarm.stop(now + dur);
      oscBass.stop(now + dur);

      notePulseRef.current = 1.0;
    },
    [arrangementId, track.id]
  );

  const startMusic = useCallback(() => {
    stopMusic();
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextCtor();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const playNext = () => {
      const idx = stepCounterRef.current % track.melody.length;
      triggerMusicalNote(ctx, track.melody[idx], track.bass[idx], stepCounterRef.current);
      stepCounterRef.current += 1;
    };

    playNext();
    const intervalMs = Math.round(track.stepMs * arrangement.speedMult);
    seqTimerRef.current = window.setInterval(playNext, intervalMs);
    setPlaying(true);
  }, [arrangement.speedMult, stopMusic, track, triggerMusicalNote]);

  // Restart sequence cleanly when user clicks a new vinyl disc or switches arrangement while playing
  useEffect(() => {
    if (playing) {
      const id = window.setTimeout(() => startMusic(), 10);
      return () => window.clearTimeout(id);
    }
  }, [selectedTrackIndex, arrangementId, playing, startMusic]);

  // If user clicked a vinyl disc directly, auto-start playing that disc's piece!
  useEffect(() => {
    if (playSignal > 0) {
      const id = window.setTimeout(() => startMusic(), 10);
      return () => window.clearTimeout(id);
    }
  }, [playSignal, startMusic]);

  useEffect(() => {
    return () => {
      stopMusic();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, [stopMusic]);

  return (
    <div className="ars-paper-card rounded-3xl p-5 md:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D96B27]">
            Versão {versionNumber}/9 · {track.instrument} × {arrangement.label}
          </p>
          <h4 className="font-display text-lg md:text-xl font-bold text-[#1A1715] mt-0.5 flex items-center gap-2">
            <Music2 className="w-4 h-4 text-[#D96B27]" />
            <span>{track.label}</span>
          </h4>
        </div>

        <button
          type="button"
          onClick={() => (playing ? stopMusic() : startMusic())}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
            playing
              ? 'bg-[#D94E28] text-[#FAF6EE]'
              : 'bg-[#1A1715] text-[#FAF6EE] hover:bg-[#D96B27]'
          }`}
        >
          {playing ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span>{playing ? 'Pausar Música' : 'Tocar Música'}</span>
        </button>
      </div>

      {/* Quick Track Selector synced with Vinyl Discs */}
      <div className="flex flex-wrap gap-1.5">
        {MUSIC_TRACKS.map((t, idx) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onSelectTrackIndex?.(idx)}
            className={`px-3 py-1 rounded-full font-mono text-[9px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
              selectedTrackIndex === idx
                ? 'bg-[#1A1715] text-[#FAF6EE]'
                : 'bg-white/75 border border-[#1A1715]/12 text-[#5A524B]'
            }`}
          >
            Disco 0{idx + 1}: {t.instrument}
          </button>
        ))}
      </div>

      <div
        className="relative rounded-2xl border border-[#1A1715]/10 bg-[#FAF6EE]/80 overflow-hidden"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const norm = (e.clientY - rect.top) / rect.height;
          intensity.set(0.35 + (1 - Math.min(1, Math.max(0, norm))) * 0.9);
        }}
      >
        <canvas ref={canvasRef} width={920} height={210} className="w-full h-40 block" />
        <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#5A524B] bg-white/80 px-2.5 py-1 rounded-full border border-[#1A1715]/10">
          <Waves className="w-3 h-3 text-[#D96B27]" />
          <span>{arrangement.desc}</span>
        </div>
      </div>

      {/* 3 Arrangement Styles -> 3 Discs × 3 Arrangements = 9 Distinct Musical Versions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {ARRANGEMENTS.map((arr) => (
            <button
              key={arr.id}
              type="button"
              onClick={() => setArrangementId(arr.id)}
              className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                arrangementId === arr.id
                  ? 'text-[#FAF6EE]'
                  : 'bg-white/80 border border-[#1A1715]/12 text-[#5A524B] hover:text-[#1A1715]'
              }`}
              style={arrangementId === arr.id ? { backgroundColor: arr.accent } : undefined}
            >
              {arr.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-[#5A524B]">3 Discos × 3 Arranjos = 9 versões</span>
      </div>
    </div>
  );
}
