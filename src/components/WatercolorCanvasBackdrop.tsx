'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function WatercolorCanvasBackdrop() {
  const { scrollYProgress } = useScroll();

  // Continuous smooth background paper-wash gradient across all 9 art sections
  const bgWash = useTransform(
    scrollYProgress,
    [0, 0.1, 0.2, 0.3, 0.42, 0.54, 0.66, 0.78, 0.9, 1],
    [
      '#FAF6EE', // Hero: Cream Watercolor Paper
      '#FAF1E4', // 01 Pintura: Warm Ochre & Peach
      '#EEF1FA', // 02 Modelagem 3D: Ice Cobalt & Lavender
      '#E8F4ED', // 03 Video Games: Celadon Mint
      '#FCF0E3', // 04 Música: Apricot & Sunlit Amber
      '#FCEBF1', // 05 Animes: Sakura Rose & Soft Lilac
      '#EAEFF6', // 06 Filmes: Slate Mist & Warm Silver
      '#EFF3E8', // 07 Séries: Pale Sage & Champagne
      '#F8F1E7', // 08 Livros: Antique Parchment
      '#E6F4F4', // 09 Generativa: Aqua Cyan & Iris
    ]
  );

  // Moving organic pigment blooms that drift slowly as you scroll
  const bloomOneY = useTransform(scrollYProgress, [0, 1], ['0%', '36%']);
  const bloomTwoY = useTransform(scrollYProgress, [0, 1], ['15%', '-28%']);
  const bloomThreeRotate = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const bloomOneColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [
      'rgba(232, 114, 78, 0.26)',  // Coral watercolor
      'rgba(96, 134, 214, 0.25)',  // Cobalt watercolor
      'rgba(229, 125, 162, 0.28)', // Sakura watercolor
      'rgba(182, 148, 72, 0.24)',  // Ochre gold watercolor
      'rgba(62, 168, 176, 0.26)',  // Turquoise watercolor
    ]
  );

  const bloomTwoColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [
      'rgba(218, 172, 86, 0.24)',  // Warm honey
      'rgba(102, 186, 146, 0.24)', // Sage mint
      'rgba(155, 128, 214, 0.24)', // Soft iris
      'rgba(214, 118, 96, 0.24)',  // Terracotta blush
      'rgba(128, 152, 224, 0.25)', // Periwinkle
    ]
  );

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
      style={{ backgroundColor: bgWash }}
    >
      {/* Watercolor Pigment Bloom 1 */}
      <motion.div
        className="absolute -top-[18%] -left-[12%] w-[72vw] h-[72vw] rounded-full blur-[90px] will-change-transform"
        style={{
          y: bloomOneY,
          backgroundColor: bloomOneColor,
        }}
      />

      {/* Watercolor Pigment Bloom 2 */}
      <motion.div
        className="absolute top-[28%] -right-[16%] w-[64vw] h-[64vw] rounded-full blur-[100px] will-change-transform"
        style={{
          y: bloomTwoY,
          backgroundColor: bloomTwoColor,
        }}
      />

      {/* Watercolor Wet-Edge Wash Ring */}
      <motion.div
        className="absolute bottom-[-20%] left-[18%] w-[58vw] h-[58vw] rounded-[44%_56%_62%_38%/48%_40%_60%_52%] blur-[85px] opacity-40 will-change-transform"
        style={{
          rotate: bloomThreeRotate,
          background:
            'radial-gradient(circle at 40% 40%, rgba(232,114,78,0.22), rgba(102,166,214,0.18), transparent 72%)',
        }}
      />

      {/* Cold-Pressed Cotton Watercolor Paper Texture */}
      <div
        className="absolute inset-0 opacity-[0.28] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0.15'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)' opacity='0.22'/%3E%3C/svg%3E")`,
        }}
      />
    </motion.div>
  );
}
