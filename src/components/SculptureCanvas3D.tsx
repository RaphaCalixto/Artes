'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

export type GlobeMode = 'earth' | 'night' | 'wireframe';

// Cultural & Climate hubs adapted from RaphaCalixto/Clima-mundial-tempo-real
const GLOBAL_HUBS = [
  { name: 'São Paulo', lat: -23.55, lng: -46.63, color: '#F59E0B' },
  { name: 'Paris', lat: 48.85, lng: 2.35, color: '#38BDF8' },
  { name: 'Tóquio', lat: 35.67, lng: 139.65, color: '#F472B6' },
  { name: 'Nova York', lat: 40.71, lng: -74.0, color: '#34D399' },
  { name: 'Londres', lat: 51.5, lng: -0.12, color: '#60A5FA' },
  { name: 'Cairo', lat: 30.04, lng: 31.23, color: '#FBBF24' },
  { name: 'Florença', lat: 43.77, lng: 11.25, color: '#FB7185' },
  { name: 'Sydney', lat: -33.86, lng: 151.2, color: '#22D3EE' },
];

// Dense populated urban regions across Earth so "Luzes Noturnas" sparkles with illuminated cities
const URBAN_CLUSTERS: [number, number][] = [
  // South America
  [-23.55, -46.63], [-22.9, -43.17], [-19.9, -43.9], [-12.97, -38.5], [-8.05, -34.88],
  [-3.73, -38.52], [-15.79, -47.88], [-30.03, -51.22], [-25.43, -49.27], [-34.6, -58.38],
  [-33.45, -70.66], [-12.04, -77.04], [4.71, -74.07], [10.48, -66.9], [-0.18, -78.46],
  [-1.45, -48.5], [-3.11, -60.02], [-27.59, -48.54], [-16.68, -49.26], [-21.17, -47.81],
  // North America
  [40.71, -74.0], [34.05, -118.24], [41.87, -87.62], [29.76, -95.36], [33.44, -112.07],
  [25.76, -80.19], [37.77, -122.41], [47.6, -122.33], [32.77, -96.79], [39.95, -75.16],
  [42.36, -71.05], [33.74, -84.38], [45.5, -73.56], [43.65, -79.38], [19.43, -99.13],
  [20.65, -103.34], [25.68, -100.31], [38.9, -77.03], [39.73, -104.99], [36.16, -115.13],
  // Europe
  [51.5, -0.12], [48.85, 2.35], [52.52, 13.4], [40.41, -3.7], [41.9, 12.49],
  [45.46, 9.19], [52.36, 4.9], [50.85, 4.35], [48.2, 16.37], [50.07, 14.43],
  [52.22, 21.01], [59.32, 18.06], [55.67, 12.56], [60.16, 24.93], [55.75, 37.61],
  [59.93, 30.33], [38.72, -9.13], [41.38, 2.17], [37.98, 23.72], [41.0, 28.97],
  [44.42, 26.1], [47.49, 19.04], [47.37, 8.54], [48.13, 11.58], [53.55, 9.99],
  // Africa & Middle East
  [30.04, 31.23], [33.57, -7.58], [36.75, 3.05], [36.8, 10.18], [6.52, 3.37],
  [5.6, -0.18], [-1.29, 36.82], [-26.2, 28.04], [-33.92, 18.42], [9.03, 38.74],
  [-4.44, 15.26], [24.71, 46.67], [25.2, 55.27], [29.37, 47.97], [32.08, 34.78],
  [35.68, 51.38], [33.31, 44.36], [21.48, 39.19], [25.28, 51.53], [14.71, -17.46],
  // Asia
  [28.61, 77.2], [19.07, 72.87], [12.97, 77.59], [13.08, 80.27], [22.57, 88.36],
  [24.86, 67.0], [31.52, 74.35], [23.81, 90.41], [13.75, 100.5], [10.82, 106.62],
  [21.02, 105.83], [3.13, 101.68], [1.35, 103.81], [-6.2, 106.84], [14.59, 120.98],
  [39.9, 116.4], [31.23, 121.47], [23.12, 113.26], [22.31, 114.16], [30.57, 104.06],
  [34.34, 108.93], [29.56, 106.55], [37.56, 126.97], [35.17, 129.07], [35.67, 139.65],
  [34.69, 135.5], [35.18, 136.9], [43.06, 141.35], [25.03, 121.56], [41.29, 69.24],
  // Oceania
  [-33.86, 151.2], [-37.81, 144.96], [-27.46, 153.02], [-31.95, 115.86], [-36.84, 174.76],
];

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function WeatherStyleEarthGlobe({
  mode,
  autoRotate,
}: {
  mode: GlobeMode;
  autoRotate: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Group>(null);
  const nightLightsRef = useRef<THREE.Points>(null);

  const [dayTex, setDayTex] = useState<THREE.Texture | null>(null);
  const [nightTex, setNightTex] = useState<THREE.Texture | null>(null);
  const [bumpTex, setBumpTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let mounted = true;

    const loadTex = (url: string, isSRGB: boolean, setter: (t: THREE.Texture) => void) => {
      loader.load(url, (tex) => {
        if (!mounted) {
          tex.dispose();
          return;
        }
        tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        tex.needsUpdate = true;
        setter(tex);
      });
    };

    loadTex('/textures/earth-blue-marble.jpg', true, setDayTex);
    loadTex('/textures/earth-night.jpg', true, setNightTex);
    loadTex('/textures/earth-topology.png', false, setBumpTex);

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      dayTex?.dispose();
      nightTex?.dispose();
      bumpTex?.dispose();
    };
  }, [dayTex, nightTex, bumpTex]);

  // Precompute 3D city beacon positions, curved arcs & expanded warm-yellow urban clusters
  const { hubPoints, arcLines, cityLightsGeometry } = useMemo(() => {
    const R = 1.68;
    const pts = GLOBAL_HUBS.map((h) => ({
      ...h,
      pos: latLngToVec3(h.lat, h.lng, R + 0.025),
    }));

    const arcs: { points: THREE.Vector3[]; color: string }[] = [];
    const pairs = [
      [0, 1],
      [1, 2],
      [1, 6],
      [3, 4],
      [0, 3],
      [2, 7],
      [4, 5],
      [5, 2],
    ];

    pairs.forEach(([aIdx, bIdx]) => {
      const a = pts[aIdx].pos;
      const b = pts[bIdx].pos;
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const lift = 1.68 + a.distanceTo(b) * 0.24;
      mid.normalize().multiplyScalar(lift);

      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      arcs.push({ points: curve.getPoints(36), color: pts[aIdx].color });
    });

    // Scatter deterministic neighborhood clusters around each real city so population lights sparkle clearly
    const coords: number[] = [];
    const colors: number[] = [];
    const cWarm = new THREE.Color('#FFE066');
    const cGold = new THREE.Color('#FFB703');

    URBAN_CLUSTERS.forEach(([lat, lng], idx) => {
      const base = latLngToVec3(lat, lng, R + 0.018);
      coords.push(base.x, base.y, base.z);
      colors.push(cWarm.r, cWarm.g, cWarm.b);

      // 3 deterministic satellite neighborhood dots around each metropolis
      for (let k = 1; k <= 3; k++) {
        const dLat = Math.sin(idx * 17.3 + k * 4.1) * 2.4;
        const dLng = Math.cos(idx * 11.7 + k * 5.9) * 2.8;
        const sub = latLngToVec3(lat + dLat, lng + dLng, R + 0.015);
        coords.push(sub.x, sub.y, sub.z);
        const mix = cWarm.clone().lerp(cGold, k / 3);
        colors.push(mix.r, mix.g, mix.b);
      }
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    return { hubPoints: pts, arcLines: arcs, cityLightsGeometry: geo };
  }, []);

  useEffect(() => {
    return () => {
      cityLightsGeometry.dispose();
    };
  }, [cityLightsGeometry]);

  useFrame(({ clock }, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.2;
    }
    if (pulseRef.current) {
      const s = 1 + Math.sin(clock.elapsedTime * 3.2) * 0.22;
      pulseRef.current.children.forEach((child, idx) => {
        const localScale = 0.85 + Math.sin(clock.elapsedTime * 3.2 + idx * 0.7) * 0.28;
        child.scale.setScalar(localScale * 0.8 + s * 0.2);
      });
    }
    if (nightLightsRef.current) {
      const mat = nightLightsRef.current.material as THREE.PointsMaterial;
      mat.opacity = 0.78 + Math.sin(clock.elapsedTime * 2.4) * 0.2;
    }
  });

  const isWire = mode === 'wireframe';
  const isNight = mode === 'night';

  return (
    <group ref={groupRef} rotation={[0.2, -1.1, 0.06]}>
      {/* Earth Sphere (key forces Three.js shader recompilation once textures load) */}
      <mesh>
        <sphereGeometry args={[1.68, 64, 64]} />
        {isWire ? (
          <meshStandardMaterial key="wire" color="#38BDF8" wireframe roughness={0.35} />
        ) : isNight ? (
          <meshStandardMaterial
            key={`night-${Boolean(nightTex)}-${Boolean(dayTex)}-${Boolean(bumpTex)}`}
            map={nightTex ?? dayTex}
            bumpMap={bumpTex}
            bumpScale={0.05}
            color="#DCE9FF"
            emissive="#0E1E38"
            emissiveIntensity={0.28}
            roughness={0.58}
            metalness={0.08}
          />
        ) : (
          <meshStandardMaterial
            key={`day-${Boolean(dayTex)}-${Boolean(bumpTex)}`}
            map={dayTex}
            bumpMap={bumpTex}
            bumpScale={0.055}
            color={dayTex ? '#FFFFFF' : '#1E3A8A'}
            roughness={0.48}
            metalness={0.08}
          />
        )}
      </mesh>

      {/* Bright yellow urban city dots illuminating Earth when Luzes Noturnas is active */}
      {isNight && (
        <points ref={nightLightsRef} geometry={cityLightsGeometry}>
          <pointsMaterial
            size={0.055}
            color="#FFE066"
            transparent
            opacity={0.96}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      )}

      {/* Atmospheric glow halo */}
      {!isWire && (
        <mesh>
          <sphereGeometry args={[1.77, 48, 48]} />
          <meshBasicMaterial
            color={isNight ? '#FBBF24' : '#38BDF8'}
            transparent
            opacity={isNight ? 0.14 : 0.16}
            side={THREE.BackSide}
          />
        </mesh>
      )}

      {/* Elevated great-circle arcs */}
      {arcLines.map((arc, i) => (
        <Line
          key={`arc-${i}`}
          points={arc.points}
          color={isNight ? '#FDE047' : arc.color}
          lineWidth={1.6}
          transparent
          opacity={isNight ? 0.65 : 0.82}
        />
      ))}

      {/* Glowing city beacons */}
      <group ref={pulseRef}>
        {hubPoints.map((hub) => (
          <mesh key={hub.name} position={hub.pos}>
            <sphereGeometry args={[0.036, 16, 16]} />
            <meshBasicMaterial color={isNight ? '#FEF08A' : hub.color} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

interface SculptureCanvas3DProps {
  interactive?: boolean;
  showControls?: boolean;
  className?: string;
}

export function SculptureCanvas3D({
  interactive = true,
  showControls = true,
  className = '',
}: SculptureCanvas3DProps) {
  const [mode, setMode] = useState<GlobeMode>('earth');
  const [autoRotate, setAutoRotate] = useState(true);

  return (
    <div
      className={`relative w-full h-full bg-[radial-gradient(ellipse_at_center,_#182D4F_0%,_#0D1B33_60%,_#071021_100%)] ${className}`}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.35, 4.9], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={mode === 'night' ? 1.05 : 1.65} />
        <directionalLight position={[5, 3, 5]} intensity={mode === 'night' ? 0.95 : 1.5} color="#FFFFFF" />
        <pointLight
          position={[-4, -3, 3]}
          intensity={mode === 'night' ? 1.15 : 0.9}
          color={mode === 'night' ? '#FBBF24' : '#38BDF8'}
        />

        {/* Crisp 3D Twinkling Starfield instead of flat black void */}
        <Stars
          radius={28}
          depth={24}
          count={2600}
          factor={3.2}
          saturation={0.4}
          fade
          speed={0.45}
        />

        <WeatherStyleEarthGlobe mode={mode} autoRotate={autoRotate} />

        {interactive && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.75}
            autoRotate={false}
          />
        )}
      </Canvas>

      {showControls && (
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-[#0A1428]/80 border border-sky-400/35 px-1.5 py-1 backdrop-blur-md shadow-lg">
            {(
              [
                { id: 'earth', label: 'Blue Marble' },
                { id: 'night', label: 'Luzes Noturnas' },
                { id: 'wireframe', label: 'Topologia' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMode(opt.id)}
                className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  mode === opt.id
                    ? opt.id === 'night'
                      ? 'bg-amber-400 text-[#1A1715] font-semibold'
                      : 'bg-sky-500 text-white'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="pointer-events-auto font-mono text-[10px] uppercase tracking-[0.14em] text-sky-100 bg-[#0A1428]/80 hover:bg-sky-600/80 px-3 py-1.5 rounded-full border border-sky-400/35 backdrop-blur-md transition-colors cursor-pointer"
          >
            {autoRotate ? 'Rotação: Ativa ↻' : 'Rotação: Pausada'}
          </button>
        </div>
      )}
    </div>
  );
}
