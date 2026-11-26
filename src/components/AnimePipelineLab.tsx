'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface PipelineStage {
  step: string;
  title: string;
  japanese: string;
  role: string;
  summary: string;
  deliverable: string;
  image: string;
  accent: string;
}

const STAGES: PipelineStage[] = [
  {
    step: '01',
    title: 'Material Original (Mangá / Light Novel)',
    japanese: '原作 · GENSAAKU',
    role: 'Mangaká & Editora',
    summary:
      'Quase todo anime começa no papel: o autor cria personagens, ritmo de quadros e mitologia em capítulos semanais ou mensais antes de qualquer câmera existir.',
    deliverable: 'Volumes publicados + Bíblia de mundo e design base',
    image: '/images/icons/anime-tezuka.jpg',
    accent: '#B8426B',
  },
  {
    step: '02',
    title: 'Comitê de Produção & Financiamento',
    japanese: '製作委員会 · SEISAKU IINKAI',
    role: 'Produtores, Estúdio & Emissoras',
    summary:
      'Estúdios, gravadoras, distribuidoras e marcas formam um comitê para dividir custos de produção, definir o número de episódios, janela de estreia e orçamento por cena.',
    deliverable: 'Cronograma da temporada + Aprovação do estúdio e diretor',
    image: '/images/icons/anime-dbz.jpg',
    accent: '#D94E28',
  },
  {
    step: '03',
    title: 'Roteiro & Storyboard (Ekonte)',
    japanese: '絵コンテ · EKONTE',
    role: 'Diretor do Episódio & Roteirista',
    summary:
      'O episódio é desenhado em quadrinhos técnicos com setas de movimento de câmera, duração exata em segundos/frames e marcações de diálogo e corte.',
    deliverable: 'Caderno Ekonte (~300 planos por episódio de 24 min)',
    image: '/images/icons/anime-storyboard.png',
    accent: '#1E5A7A',
  },
  {
    step: '04',
    title: 'Layout & Genga (Animação-Chave · KyoAni)',
    japanese: '原画 · GENGA',
    role: 'Animadores-Chave (Kyoto Animation)',
    summary:
      'Artistas desenham as folhas-chave (genga) com anatomia, expressão e tempo exato de movimento. Folhas reais como as da Kyoto Animation definem o padrão técnico da cena.',
    deliverable: 'Folhas Genga assinadas + Revisão do Diretor de Animação (Sakkan)',
    image: '/images/curated/anime-genga-kyoani.jpg',
    accent: '#B58428',
  },
  {
    step: '05',
    title: 'Douga, Pintura Digital & Fundos em Guache (Ghibli)',
    japanese: '動画・背景 · DOUGA & HAIKEI',
    role: 'Intervaladores, Coloristas & Cenógrafos Studio Ghibli',
    summary:
      'Enquanto o Douga suaviza os quadros intermediários, mestres de cenário criam céus, florestas e nuvens pintadas em guache à mão livre — assinatura clássica do Studio Ghibli.',
    deliverable: 'Quadros limpos coloridos + Cenários multicamadas em guache',
    image: '/images/curated/anime-bg-ghibli.jpg',
    accent: '#2F6B55',
  },
  {
    step: '06',
    title: 'Composição, Pós-Produção & Seiyuu (Ufotable)',
    japanese: '撮影・音響 · SATSUEI & ONKYŌ',
    role: 'Composição 3D/2D (Ufotable), Dubladores & Trilha',
    summary:
      'Personagens 2D são integrados a câmeras 3D, partículas volumétricas e iluminação pós-processada (como na Ufotable), somados às vozes dos seiyuu e à trilha orquestral.',
    deliverable: 'Episódio masterizado pronto para cinema e transmissão global',
    image: '/images/curated/anime-comp-ufotable.jpg',
    accent: '#B8426B',
  },
];

export function AnimePipelineLab() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STAGES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  const stage = STAGES[activeIdx];

  return (
    <div className="ars-paper-card rounded-3xl p-5 md:p-6 h-full flex flex-col justify-between gap-5">
      {/* Header + Auto-Tour */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B8426B]">
            Processo Interativo // Da Ideia ao Episódio Final
          </p>
          <h3 className="font-display font-bold text-xl md:text-2xl text-[#1A1715] mt-0.5">
            Como Nasce um Anime (6 Etapas)
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setAutoPlay((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
            autoPlay
              ? 'bg-[#B8426B] text-[#FAF6EE]'
              : 'bg-white/85 border border-[#1A1715]/15 text-[#1A1715] hover:border-[#B8426B]'
          }`}
        >
          {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{autoPlay ? 'Pausar Tour' : 'Tour Automático'}</span>
        </button>
      </div>

      {/* Stepper Rail with shared layoutId indicator */}
      <div className="grid grid-cols-6 gap-1.5 bg-white/70 p-1.5 rounded-2xl border border-[#1A1715]/10">
        {STAGES.map((st, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={st.step}
              type="button"
              onClick={() => {
                setAutoPlay(false);
                setActiveIdx(idx);
              }}
              className="relative py-2 px-1 rounded-xl font-mono text-[10px] uppercase tracking-[0.12em] text-center cursor-pointer transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="anime-pipeline-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl shadow-sm"
                  style={{ backgroundColor: st.accent }}
                />
              )}
              <span
                className={`relative z-10 font-semibold ${
                  active ? 'text-[#FAF6EE]' : 'text-[#5A524B] hover:text-[#1A1715]'
                }`}
              >
                {st.step}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Stage Card — Expanded vertically to align with the 2x2 Anime Grid */}
      <div className="relative flex-1 flex flex-col justify-between min-h-[470px] rounded-2xl bg-white/85 border border-[#1A1715]/12 p-4 md:p-5 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.step}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="h-full flex flex-col justify-between gap-4"
          >
            <div className="relative h-64 sm:h-72 lg:h-[365px] rounded-xl overflow-hidden border border-[#1A1715]/10 bg-[#1A1715]/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={stage.image}
                alt={stage.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1715]/75 via-transparent to-transparent flex items-end justify-between p-3">
                <span
                  className="px-2.5 py-1 rounded-full text-[#FAF6EE] font-mono text-[9px] uppercase tracking-[0.18em]"
                  style={{ backgroundColor: stage.accent }}
                >
                  ETAPA {stage.step} · {stage.japanese}
                </span>
                <span className="font-mono text-[9px] text-[#FAF6EE]/90 bg-[#1A1715]/70 px-2.5 py-1 rounded-full">
                  {stage.role}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-display font-bold text-xl text-[#1A1715]">{stage.title}</h4>
              <p className="text-sm text-[#5A524B] leading-relaxed">{stage.summary}</p>
            </div>

            <div className="pt-3 border-t border-[#1A1715]/10">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#5A524B] block">
                Entrega da Etapa
              </span>
              <p className="font-mono text-xs text-[#1A1715] mt-0.5">{stage.deliverable}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Prev/Next Navigation */}
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={() => {
            setAutoPlay(false);
            setActiveIdx((prev) => (prev - 1 + STAGES.length) % STAGES.length);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/85 border border-[#1A1715]/15 font-mono text-[10px] uppercase tracking-[0.14em] text-[#1A1715] hover:border-[#B8426B] cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Anterior</span>
        </button>

        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A524B]">
          Passo {activeIdx + 1} de {STAGES.length}
        </span>

        <button
          type="button"
          onClick={() => {
            setAutoPlay(false);
            setActiveIdx((prev) => (prev + 1) % STAGES.length);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1A1715] text-[#FAF6EE] hover:bg-[#B8426B] font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
        >
          <span>Próxima Etapa</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
