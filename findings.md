# Findings & Decisions

## Requirements
- Site bem detalhado sobre Arte e Inovação no geral: Quadros Artísticos, Modelagem 3D, Video Games, Música, Animes, Filmes, Séries, Literatura/Livros e Arte Generativa/Instalações.
- Referência visual e cinética: Awwwards Sites of the Day (animações, transições, tipografia expressiva, cards diferenciados, elementos interativos únicos).
- Usar o ecossistema completo de skills e libs: Next.js App Router, GSAP (`useGSAP`, `ScrollTrigger`, `SplitText`, `Flip`, `Draggable`), Framer Motion (`MotionValue`, `useSpring`, `AnimatePresence`, `layoutId`), Lenis, Three.js / React Three Fiber, Remotion (`@remotion/player`), HTML5 Canvas 2D e React Bits.

## Research Findings
- Awwwards Sites of the Day destaca forte contraste tipográfico (títulos em escala monumental misturando grotescas e serifas itálicas), micro-metadados em monoespaçada, tags de disciplina/prêmio, hover previews magnéticos e transição fluida entre lista e detalhe.
- `gsap` v3.13+ inclui todos os plugins (`SplitText`, `Flip`, `Draggable`, `InertiaPlugin`, `ScrollTrigger`, `Observer`) gratuitamente no pacote `gsap` padrão.
- React Bits possui `rb-add.mjs` para buscar código fonte real de componentes sem alucinar props.
- No Windows com PowerShell restrito, usar `npm.cmd` e `npx.cmd`.

## Technical Decisions
| Decision | Rationale |
|----------|-----------|
| Paleta Ônix `#0A0A0C` + Grafite `#131318` + Marfim `#F4EFE6` + Vermelhão `#E84A27` + Ouro `#D4AF37` | Contraste de galeria contemporânea e editorial de vanguarda |
| Fontes via `next/font/google`: `Syne`, `Cormorant_Garamond`, `Plus_Jakarta_Sans`, `JetBrains_Mono` | Carregamento otimizado sem FOUT e zero fontes genéricas |
| Arte visual procedural (SVG artístico de alta precisão, shaders 3D WebGL, Canvas 2D e Remotion Player) | Zero links externos quebrados, renderização nítida e interatividade real |

## Issues Encountered
| Issue | Resolution |
|-------|------------|
| ExecutionPolicy bloqueando `.ps1` no terminal | Executar comandos Node via `.cmd` e PowerShell scripts com `-ExecutionPolicy Bypass` |

## Resources
- `design-system/ars-nova/MASTER.md`
- `C:\Users\NaoDr\.gemini\config\skills\react-bits\scripts\rb-add.mjs`
