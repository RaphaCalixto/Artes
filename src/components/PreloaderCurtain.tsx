'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function PreloaderCurtain() {
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const alreadySeen = window.sessionStorage.getItem('ars-nova-light-intro-v2');
    if (alreadySeen) return;

    let current = 0;
    let closeTimer: number | undefined;
    let intervalId: number | undefined;

    const rafId = window.requestAnimationFrame(() => {
      setVisible(true);
      intervalId = window.setInterval(() => {
        current += Math.floor(Math.random() * 16) + 12;
        if (current >= 100) {
          setPercent(100);
          if (intervalId) window.clearInterval(intervalId);
          closeTimer = window.setTimeout(() => {
            setVisible(false);
            window.sessionStorage.setItem('ars-nova-light-intro-v2', '1');
          }, 220);
        } else {
          setPercent(current);
        }
      }, 42);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (intervalId) window.clearInterval(intervalId);
      if (closeTimer) window.clearTimeout(closeTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-[#FAF6EE] text-[#1A1715] flex flex-col justify-between p-6 md:p-12"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, rgba(232,114,78,0.22), transparent 50%), radial-gradient(circle at 80% 75%, rgba(30,90,122,0.18), transparent 55%)',
          }}
          aria-live="polite"
          aria-label="Carregando exposição Ars Nova"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.24em] text-[#5A524B]">
            <span>ARS NOVA // GALERIA AQUARELA</span>
            <span>9 LINGUAGENS · ARTE & INOVAÇÃO</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-serif italic text-2xl md:text-4xl text-[#D94E28]">
                Pigmento, luz, código e movimento.
              </p>
              <h2 className="font-display font-extrabold text-4xl md:text-7xl tracking-tight uppercase mt-2">
                ARS NOVA
              </h2>
            </div>
            <div className="font-mono text-5xl md:text-8xl font-light tabular-nums tracking-tighter text-[#1A1715]">
              {String(percent).padStart(3, '0')}
              <span className="text-[#D94E28] text-2xl md:text-4xl">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
