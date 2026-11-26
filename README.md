# 🎨 ARS NOVA — Galeria Aquarela de Arte & Inovação

> Uma exposição digital interativa em tons claros e aquarela dinâmica que explora como **9 grandes linguagens artísticas** impulsionaram os principais saltos tecnológicos da história — da perspectiva renascentista ao WebGL em tempo real.

![Hero ARS NOVA — Aquarela & Tipografia Cinética](docs/screenshots/01-hero-aquarela.png)

---

## 📸 Prints do Projeto

### 1. Globo Terrestre 3D (WebGL) & Modelagem Blender
Globo 3D interativo com texturas reais (`earth-blue-marble.jpg`, `earth-night.jpg`, `earth-topology.png`), estrelas cintilantes, modo **Luzes Noturnas** com iluminação amarela nas grandes metrópoles globais e cards com rotação 360°.

![Globo 3D Luzes Noturnas e Modelagem Blender](docs/screenshots/02-globo-3d-luzes-noturnas.png)

### 2. Filmes & Cinematografia (LUTs & Lentes)
Capítulo interativo com simulador de Color Grading (**ACES Natural**, **35mm Sépia**, **Noir P&B**, **Ouro Anamórfico**) e alternância ao vivo entre proporções `2.39:1 Scope`, `16:9` e `4:3`.

![Filmes e Cinematografia](docs/screenshots/03-filmes-cinematografia.png)

### 3. Dossiê Individual Dedicado (33 Obras Catalogadas)
Cada card das 9 artes abre uma página exclusiva (`/acervo/[slug]`) contendo notas críticas (**IMDb / Metacritic / Goodreads**), números de vendas e bilheteria, prêmios, paleta interativa com cópia de HEX e conexões sem redundância.

![Dossiê Dedicado The Legend of Zelda](docs/screenshots/04-dossie-zelda.png)

---

## ✨ Os 9 Capítulos Artísticos & Interatividades

| Cap. | Disciplina | Experiência Interativa | Dossiês Dedicados (`/acervo/[slug]`) |
| :--- | :--- | :--- | :--- |
| **01** | **Quadros Artísticos & Pintura** | Cortina comparadora **Óleo Clássico × Aquarela Fluida**, seletor de pigmento e efeito **Zoom em 3D** ao passar o cursor | Museografia Clássica, Afresco Renascentista, *A Noite Estrelada* (Van Gogh), *Moça com Brinco de Pérola* (Vermeer) |
| **02** | **Modelagem 3D & Escultura Espacial** | **Globo Terrestre 3D** (Blue Marble, Luzes Noturnas com estrelas/cidades, Topologia) + Cards giratórios **360°** | Escultura em Vidro Dicroico, *Blender 3D Viewport*, *Blender Sculpt Mode*, Shaders PBR |
| **03** | **Video Games como Obra Total** | **Mini Arcade HTML5 Canvas Jogável** na página (**Pong**, **Tetris** e **Pac-Man** com teclado ou D-Pad e vidas) | *The Legend of Zelda*, *Pac-Man (1980)*, *Grand Theft Auto V* |
| **04** | **Música & Arquitetura Sonora** | **3 Discos de Vinil** × **3 Arranjos** = 9 composições melódicas geradas ao vivo com **Web Audio API + Canvas 2D** | Piano Noturno Clássico, Violino & Cordas (Concertos), Cravo & Órgão Sinfônico |
| **05** | **Animes & Animação Quadro a Quadro** | **Como Nasce um Anime (6 Etapas)** com fotos reais (Kyoto Animation Genga, Ghibli Guache, Ufotable Compositing) + seletor de camadas e **Impact Frame** | *Dragon Ball Z*, *Osamu Tezuka (Astro Boy)*, *Ekonte (Storyboard)*, *A Viagem de Chihiro* (Oscar) |
| **06** | **Filmes & Cinematografia** | Mesa de **Color Grading (LUT)** + troca dinâmica de proporção ótica (**2.39:1 / 16:9 / 4:3**) | Lente Anamórfica & ACES, Volumes LED, Profundidade Ótica, Sala Escura IMAX |
| **07** | **Séries & Dramaturgia Serializada** | Acordeão cinematográfico expansível com obras consagradas da TV e streaming | *Game of Thrones* (HBO), *Breaking Bad*, *Stranger Things*, *The Walking Dead* |
| **08** | **Livros & Literatura Experimental** | **Capas 3D interativas** que se abrem revelando ilustrações históricas exclusivas de cada obra e citações | *A Guerra dos Tronos* (Marc Simonetti), *1984*, *Hamlet* (*Ofélia* de Millais), *Dom Quixote* (Gustave Doré) |
| **09** | **Arte Generativa & Instalações** | Cards com bordas cônicas prismáticas + **Mesa de Curadoria Arrastável** (`GSAP Draggable`) + **Linha do Tempo Horizontal** cobrindo todas as 9 artes | Instalação Ondas Cáusticas, Projeções Responsivas ao Movimento, Campos de Partículas GPGPU |

---

## 🛠️ Tecnologias & Bibliotecas Utilizadas

- **Framework:** [Next.js 16.4.6](https://nextjs.org/) (App Router, Turbopack, Cache Components & `generateStaticParams`) + [React 19.3](https://react.dev/) + **TypeScript 5**
- **Estilização & Tipografia:** [Tailwind CSS v4](https://tailwindcss.com/) + Google Fonts (`Syne`, `Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Animações & Interatividade:** [GSAP 3](https://gsap.com/) (`ScrollTrigger`, `SplitText`, `Flip`, `Draggable`) + [Framer Motion](https://www.framer.com/motion/) + [React Bits](https://reactbits.dev/) (`BlurText`, `DecryptedText`, `Magnet`, `SpotlightCard`, `ScrollVelocity`, `TiltedCard`)
- **3D & WebGL:** [Three.js](https://threejs.org/) + `@react-three/fiber` v9 + `@react-three/drei` v10
- **Canvas, Vídeo & Áudio:** HTML5 Canvas 2D, Web Audio API (síntese polifônica sem dependências externas), [Remotion](https://www.remotion.dev/) & `@remotion/player`, [Lucide React](https://lucide.dev/)

---

## ⚙️ Pré-requisitos (O que é necessário para rodar)

Antes de executar o projeto na sua máquina, certifique-se de ter instalado:

- **[Node.js](https://nodejs.org/)**: versão **20.x** ou superior (testado e validado na versão **v24.15.0**)
- **Gerenciador de pacotes**: **npm 10+** (ou `pnpm` / `yarn`)
- **Navegador moderno com suporte a WebGL2 e Web Audio API** (Chrome, Edge, Firefox ou Safari atualizado)
- **Sem necessidade de banco de dados ou chaves de API pagas**: todo o acervo, áudios sintetizados, jogos arcade e texturas 3D funcionam 100% localmente offline/online após instalar as dependências.

---

## 🚀 Como Instalar e Executar Localmente

### 1. Clonar o repositório
```bash
git clone https://github.com/RaphaCalixto/Artes.git
cd Artes
```

### 2. Instalar as dependências
```bash
npm install
```

### 3. Configurar variáveis de ambiente (Opcional)
O projeto já inclui `.env.example` e funciona diretamente sem nenhuma chave secreta. Se desejar personalizar a URL/nome local, copie o arquivo de exemplo:
```bash
cp .env.example .env.local
```

### 4. Iniciar em modo de desenvolvimento
```bash
npm run dev
```
Acesse **[http://localhost:3000](http://localhost:3000)** no seu navegador.

### 5. Build e execução em produção
```bash
npm run build
npm run start
```

---

## 📁 Estrutura Principal do Projeto

```text
├── docs/screenshots/          # Prints usados na documentação (README.md)
├── public/
│   ├── images/
│   │   ├── curated/           # Pinturas clássicas, Blender 3D, KyoAni/Ghibli/Ufotable, etc.
│   │   ├── generated/         # Cenários aquarelados e peças digitais autorais
│   │   └── icons/             # Obras icônicas de animes, séries, games, música e ilustrações de livros
│   └── textures/              # Texturas 3D da Terra (Blue Marble, Night Lights, Topology, Night Sky)
├── src/
│   ├── app/
│   │   ├── page.tsx           # Página inicial com os 9 capítulos em degradê aquarelado
│   │   ├── acervo/page.tsx    # Catálogo completo filtrável com busca e GSAP Flip
│   │   └── acervo/[slug]/     # 33 páginas estáticas individuais (notas, vendas, prêmios e conexões)
│   ├── components/
│   │   ├── SculptureCanvas3D.tsx       # Globo Terrestre 3D WebGL (estrelas + Luzes Noturnas)
│   │   ├── RetroArcadeGames.tsx        # Pong, Tetris e Pac-Man jogáveis em HTML5 Canvas
│   │   ├── SonicCanvasLab.tsx          # 9 composições musicais em Web Audio API + Canvas 2D
│   │   ├── AnimePipelineLab.tsx        # Processo interativo em 6 etapas da produção de animes
│   │   ├── ArtworkDetailClient.tsx     # Template visual rico dos 33 dossiês do acervo
│   │   └── sections/                   # HeroSection, MasterpieceMosaicMarquee, ChaptersPart1-3, Timeline
│   └── data/
│       └── artworks.ts        # Fonte única de dados das 9 disciplinas, 33 obras e marcos cronológicos
└── .env.example               # Modelo seguro de variáveis públicas
```

---

## 📜 Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento Next.js com Turbopack |
| `npm run build` | Compila TypeScript e gera as 39 rotas estáticas otimizadas de produção |
| `npm run start` | Serve o build de produção localmente |
| `npm run lint` | Executa análise estática com ESLint em todo o código-fonte |

> **Nota para Windows PowerShell:** Caso o sistema bloqueie `npm.ps1` por ExecutionPolicy, utilize `npm.cmd` (ex: `npm.cmd run dev`).

---

## 📄 Licença & Créditos

Projeto autoral criado por **Raphael Calixto** ([GitHub](https://github.com/RaphaCalixto)) com foco em direção de arte editorial, WebGL interativo e storytelling visual. Texturas planetárias originalmente integradas a partir de [`RaphaCalixto/Clima-mundial-tempo-real`](https://github.com/RaphaCalixto/Clima-mundial-tempo-real).
