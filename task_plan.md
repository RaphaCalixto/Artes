# Task Plan: ARS NOVA — Museu Cinético de Arte & Inovação

## Goal
Construir um showcase editorial completo em nível Awwwards Site of the Day sobre Arte e Inovação (Quadros Artísticos, Modelagem 3D, Video Games, Música, Animes, Filmes, Séries, Literatura e Arte Generativa) usando Next.js App Router, GSAP, Framer Motion, Lenis, Three.js/R3F, Remotion Player, Canvas 2D e React Bits.

## Next Step
Entregar o projeto validado ao usuário com resumo fiel dos arquivos, comandos verificados e orientações de execução local.

## Current Phase
Phase 5

## Phases

### Phase 1: Requirements & Discovery
- [x] Entender intenção do usuário via onboarding interativo (ask_question)
- [x] Inspecionar referência Awwwards Sites of the Day e gerar design system base
- [x] Documentar decisões em findings.md
- **Status:** complete

### Phase 2: Planning & Structure
- [x] Scaffolding Next.js + TypeScript + Tailwind CSS
- [x] Instalar GSAP, Framer Motion, Lenis, Three.js/R3F, Remotion, Lucide
- [x] Buscar componentes React Bits reais via rb-add.mjs e definir tokens editoriais
- [x] Criar arquitetura de dados das 8+ disciplinas artísticas e estado de coleção
- **Status:** complete

### Phase 3: Implementation
- [x] Construir camada de atmosfera (NoiseOverlay, Cursor Magnético, Preloader, Lenis+GSAP)
- [x] Construir laboratório 3D (Three.js/R3F), Player Programático (Remotion) e Visualizador Sonoro (Canvas 2D)
- [x] Construir Home cinética (Hero multi-plano, Espectro Horizontal, Galeria Flip, Linha do Tempo Scrub, Colophon)
- [x] Construir rotas /acervo, /acervo/[slug] e Drawer de Coleção Pessoal
- **Status:** complete

### Phase 4: Testing & Verification
- [x] Rodar TypeScript check (`tsc --noEmit`), ESLint e `npm run build`
- [x] Validar prerendering estático de todas as 24 páginas no Next.js 16 Cache Components
- [x] Documentar resultados em progress.md
- **Status:** complete

### Phase 5: Delivery
- [x] Validar `task_plan.md` completo e revisar todos os requisitos
- [x] Entregar resumo fiel e links clicáveis ao usuário
- **Status:** complete

### Phase 6: Watercolor Light Redesign, 9 Art Chapters & Rich Visual Imagery
- [x] Buscar e baixar/gerar acervo rico de imagens reais em `public/images/` para todas as 9 artes
- [x] Implementar motor de fundo aquarela claro com degradê dinâmico contínuo entre seções
- [x] Reconstruir a Home com 9 seções dedicadas (Pintura, 3D, Video Games, Música, Animes, Filmes, Séries, Livros, Arte Generativa), cada qual com cards em formato e animação únicos
- [x] Atualizar `/acervo` e `/acervo/[slug]` para o tema claro aquarelado com imagens reais
- **Status:** complete

### Phase 7: Re-verification & Visual Polish
- [x] Rodar `tsc --noEmit`, `eslint` e `npm run build`
- [x] Atualizar `progress.md` com os resultados da reconstrução visual
- **Status:** complete

### Phase 8: Interactive Depth, Hero Motion, 3D Books & Horizontal Timeline
- [x] Adicionar animação contínua, entrada spring e parallax por mouse nas imagens do Hero
- [x] Desativar `pauseOnHover` no `ScrollVelocity` para movimento contínuo
- [x] Adicionar interatividade hands-on em todos os 9 capítulos (Pintura cortina/pigmento, Games shader switcher, Vinil clicável, Anime layers/impact, Filmes LUT/aspect ratio, Livros 3D flip-open)
- [x] Transformar `InnovationTimelineSection` em timeline horizontal com `ScrollTrigger` + `pin`
- [x] Validar `tsc --noEmit`, `eslint` e `npm run build`
- **Status:** complete

### Phase 9: Hero Fixes, Masterpiece Mosaic, Playable Arcade & 9 Classical Music Engines
- [x] Hero: colocar os 2 cards pequenos na frente do grande (`z-index`) e reduzir H1 para evitar corte
- [x] Segunda sessão (`ScrollVelocity`): adicionar mural de fundo com 15+ obras icônicas (Animes, Filmes, Séries, Música, Livros)
- [x] Video Games: trocar imagens para Zelda + GTA + Pac-Man e criar mini-arcade jogável (Pong, Tetris, Pac-Man)
- [x] Música: 3 discos (Piano, Violino, Clássico) × 3 arranjos = 9 sequenciadores musicais melódicos reais em Web Audio + Canvas 2D
- [x] Validar `tsc --noEmit`, `eslint` e `npm run build`
- **Status:** complete

### Phase 10: Watercolor Compare, 3D Planet Earth, Pac-Man Fixes, Anime Pipeline, Real Book Covers, Gen Cards & 9-Art Timeline
- [x] Pintura: usar a imagem aquarelada enviada no comparador Óleo × Aquarela
- [x] Modelagem 3D: transformar Viewport Interativo em Planeta Terra 3D e adicionar animação 360° nos cards
- [x] Arcade: desacelerar Pong e adicionar vidas; rotacionar Pac-Man na direção, desenhar fantasmas clássicos e adicionar vidas (corações)
- [x] Animes: atualizar cards para DBZ, Mangá Osamu Tezuka, Storyboard (Ekonte) e Chihiro (Oscar) + substituir player por Pipeline Interativo de Produção de Anime
- [x] Séries: colocar Casterly Rock (GoT) como primeira imagem
- [x] Livros: capas reais de clássicos (Game of Thrones, 1984, Hamlet, Dom Quixote) distintas das páginas internas
- [x] Arte Generativa (Cap 9): animações cinéticas diferenciadas nos 3 cards
- [x] Linha do Tempo Horizontal: expandir para todas as 9 formas de arte
- [x] Validar `tsc --noEmit`, `eslint` e `npm run build`
- **Status:** complete

### Phase 11: 3D Zoom Painting, User's Weather Globe 3D, Blender Visuals, Fast Pong, Tall Anime Studio Pipeline, GoT/TWD Series, Illustrated Books & Timeline Scroll Fix
- [x] Pintura: substituir 2 imagens da direita por obras famosas + animação de "Zoom em 3D" entrando na obra
- [x] Modelagem 3D: portar Globo 3D de `RaphaCalixto/Clima-mundial-tempo-real` com texturas reais e incluir software Blender nos cards
- [x] Arcade: acelerar a bola do Pong para jogabilidade responsiva
- [x] Animes: expandir verticalmente `Como Nasce um Anime` na altura dos cards ao lado e usar imagens reais de produção (KyoAni Genga, Ghibli Guache, Ufotable Compositing)
- [x] Séries: usar wallpaper da série Game of Thrones no Ep. 01 e The Walking Dead no Ep. 04
- [x] Livros: ilustrações reais de cada obra específica dentro dos livros abertos
- [x] Linha do Tempo Horizontal: corrigir bug de scroll travado no final e salto do Marco 01 no início
- [x] Validar `tsc --noEmit`, `eslint` e `npm run build`
- **Status:** complete

### Phase 12: Dedicated Page Per Card (33 Works), Vermeer Opacity Fix, Starry Earth & Night Lights, Scroll Lock Fix & Hydration Overlay Removal
- [x] Pintura: remover stagger GSAP `opacity: 0` que deixava *Moça com Brinco de Pérola* desbotada/clara
- [x] Globo 3D: substituir fundo preto por espaço estrelado (`<Stars />` + gradiente noturno) e iluminar *Luzes Noturnas* com `emissiveMap` + centenas de pontinhos amarelos nas cidades
- [x] Scroll Global & Topo nas Páginas: remover sequestro de `wheel` do Lenis (eliminando travamento de scroll após interagir com componentes) e forçar `window.scrollTo(0, 0)` ao abrir páginas `/acervo/[slug]`
- [x] Console Hydration: adicionar `suppressHydrationWarning` em `<html>` e `<body>` contra extensões como `cz-shortcut-listen`
- [x] Páginas Dedicadas (33 Obras): mapear 1-para-1 todos os cards de todas as 9 artes (GTA V, Zelda, Pac-Man, DBZ, Tezuka, Storyboard, Chihiro, 3 Generativas, 4 Pinturas, 4 Modelagem 3D, 3 Música, 4 Filmes, 4 Séries, 4 Livros) com notas IMDb/Metacritic, vendas, prêmios e cards visuais
- [x] Sem redundância e links reais em `/acervo/[slug]`: seção "Outras Obras" clicável excluindo a obra atual
- [x] Validar `tsc --noEmit`, `eslint` e `npm run build` (39/39 páginas estáticas)
- **Status:** complete

## Decisions Made
| Decision | Rationale |
|----------|-----------|
| Next.js App Router + TypeScript + Tailwind | Stack recomendada e confirmada pelo usuário |
| Vanguarda Editorial Dark (#0A0A0C, #F4EFE6, #E84A27, #D4AF37) | Direção estética ousada anti-AI-slop com alto contraste |
| Syne + Cormorant Garamond + Plus Jakarta Sans + JetBrains Mono | Tipografia autoral expressiva sem Inter/Roboto/Arial |
| Dados locais tipados + localStorage via `useSyncExternalStore` | Sem banco inicial conforme escolhido, com hidratação SSR segura |
| Server Component + `generateStaticParams` + `<Suspense>` em `/acervo/[slug]` | Compatibilidade total com Next.js 16 Cache Components |

## Errors Encountered
| Error | Resolution |
|-------|------------|
| `npm.ps1` bloqueado por ExecutionPolicy no PowerShell | Usar `npm.cmd` e `npx.cmd` |
| `Flip.from` recebeu `scale: 0.94` em `onEnter` | Corrigido para `gsap.fromTo(elements, ...)` |
| React 19 `set-state-in-effect` no ESLint | Refatorado `CollectionProvider` com `useSyncExternalStore` e `PreloaderCurtain` com `requestAnimationFrame` |
| Next.js 16 Cache Components bloqueou `usePathname()` e `params` fora de `<Suspense>` | Isolado `DesktopNavLinks` em `<Suspense>` e convertido `/acervo/[slug]/page.tsx` para Server Component com `generateStaticParams` |
