import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { z } from 'zod';

export const manifestoVideoSchema = z.object({
  chapterLabel: z.string(),
  headline: z.string(),
  subline: z.string(),
  accentColor: z.string(),
  cadenceMode: z.enum(['cinema-24', 'sakuga-12', 'serial-30']),
});

export type ManifestoVideoProps = z.infer<typeof manifestoVideoSchema>;

const PARTICLES = Array.from({ length: 24 }, (_, idx) => ({
  id: idx,
  x: random(`px-${idx}`) * 1280,
  y: random(`py-${idx}`) * 720,
  size: 2 + random(`ps-${idx}`) * 4,
  speed: 0.4 + random(`pv-${idx}`) * 1.1,
}));

function OpeningPlate({
  chapterLabel,
  headline,
  accentColor,
}: Pick<ManifestoVideoProps, 'chapterLabel' | 'headline' | 'accentColor'>) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.8 },
  });

  const lineWidth = interpolate(frame, [0, 45], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const titleY = interpolate(reveal, [0, 1], [60, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0A0C',
        justifyContent: 'center',
        padding: '72px',
        color: '#F4EFE6',
      }}
    >
      <div
        style={{
          fontFamily: 'monospace',
          fontSize: 18,
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: accentColor,
          opacity: reveal,
          marginBottom: 24,
        }}
      >
        {chapterLabel}
      </div>

      <div style={{ overflow: 'hidden' }}>
        <div
          style={{
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: '-0.03em',
            textTransform: 'uppercase',
            transform: `translateY(${titleY}px)`,
            opacity: reveal,
          }}
        >
          {headline}
        </div>
      </div>

      <div
        style={{
          marginTop: 36,
          height: 2,
          width: `${lineWidth}%`,
          backgroundColor: accentColor,
        }}
      />
    </AbsoluteFill>
  );
}

function KineticMotionPlate({
  subline,
  accentColor,
  cadenceMode,
}: Pick<ManifestoVideoProps, 'subline' | 'accentColor' | 'cadenceMode'>) {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Simulates anime "on twos" (12fps feel) vs cinema vs smooth 30fps deterministically
  const step = cadenceMode === 'sakuga-12' ? 3 : cadenceMode === 'cinema-24' ? 2 : 1;
  const frame = Math.floor(rawFrame / step) * step;

  const orbit = interpolate(frame, [0, 150], [0, Math.PI * 2]);
  const scalePop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#111116',
        color: '#F4EFE6',
        overflow: 'hidden',
      }}
    >
      {/* Deterministic particle field */}
      {PARTICLES.map((p) => {
        const yPos = (p.y + frame * p.speed * 2.2) % 720;
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.x,
              top: yPos,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: p.id % 3 === 0 ? accentColor : '#F4EFE6',
              opacity: 0.35,
            }}
          />
        );
      })}

      {/* Anamorphic letterbox framing */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 58,
          backgroundColor: '#050507',
          borderBottom: '1px solid rgba(244,239,230,0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 48px',
          fontFamily: 'monospace',
          fontSize: 14,
          letterSpacing: '0.2em',
          color: '#A69F94',
        }}
      >
        <span>FRAME {String(rawFrame).padStart(3, '0')}</span>
        <span>CADÊNCIA: {cadenceMode.toUpperCase()}</span>
      </div>

      {/* Geometric centerpiece */}
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 280,
            height: 280,
            borderRadius: '50%',
            border: `2px solid ${accentColor}`,
            transform: `scale(${scalePop}) rotate(${orbit}rad)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 170,
              height: 170,
              border: '1px solid rgba(244,239,230,0.45)',
              transform: `rotate(${-orbit * 1.5}rad)`,
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            fontSize: 38,
            fontStyle: 'italic',
            fontFamily: 'serif',
            textAlign: 'center',
            maxWidth: 780,
            padding: '0 32px',
            lineHeight: 1.25,
            color: '#F4EFE6',
            textShadow: '0 8px 30px rgba(0,0,0,0.9)',
          }}
        >
          {subline}
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 58,
          backgroundColor: '#050507',
          borderTop: '1px solid rgba(244,239,230,0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 48px',
          fontFamily: 'monospace',
          fontSize: 13,
          letterSpacing: '0.2em',
          color: accentColor,
        }}
      >
        <span>REMOTION DETERMINISTIC ENGINE</span>
        <span>2.39:1 ANAMORPHIC RATIO</span>
      </div>
    </AbsoluteFill>
  );
}

export const ArtManifestoVideo: React.FC<ManifestoVideoProps> = ({
  chapterLabel,
  headline,
  subline,
  accentColor,
  cadenceMode,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0A0C' }}>
      <Sequence from={0} durationInFrames={95}>
        <OpeningPlate
          chapterLabel={chapterLabel}
          headline={headline}
          accentColor={accentColor}
        />
      </Sequence>
      <Sequence from={90} durationInFrames={150}>
        <KineticMotionPlate
          subline={subline}
          accentColor={accentColor}
          cadenceMode={cadenceMode}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
