export type DisciplineId =
  | 'pintura'
  | 'modelagem-3d'
  | 'video-games'
  | 'musica'
  | 'animes'
  | 'filmes'
  | 'series'
  | 'livros'
  | 'arte-generativa';

export interface GalleryImage {
  src: string;
  caption: string;
  tag: string;
  artworkSlug: string;
}

export interface DisciplineMeta {
  id: DisciplineId;
  index: string;
  name: string;
  shortName: string;
  tagline: string;
  accent: string;
  washLabel: string;
  innovationAxis: string;
  keyTools: string[];
  description: string;
  heroImage: string;
  showcaseImages: GalleryImage[];
}

export interface ArtworkStat {
  label: string;
  value: string;
}

export interface ArtworkHighlightCard {
  title: string;
  detail: string;
}

export interface ArtworkEntry {
  slug: string;
  catalogCode: string;
  title: string;
  subtitle: string;
  discipline: DisciplineId;
  era: string;
  yearLabel: string;
  creatorOrMovement: string;
  innovationLeap: string;
  summary: string;
  editorialEssay: string[];
  impactStats: ArtworkStat[];
  importanceHighlights: ArtworkHighlightCard[];
  technicalSpecs: { label: string; value: string }[];
  palette: [string, string, string, string];
  imageSrc: string;
  imageAlt: string;
  galleryImages: GalleryImage[];
  awwwardsScore: {
    design: string;
    usability: string;
    creativity: string;
    content: string;
  };
  featured?: boolean;
}

export interface InnovationEra {
  id: string;
  period: string;
  title: string;
  disciplineBridge: string;
  breakthrough: string;
  impact: string;
  coordinates: string;
}

export const DISCIPLINES: DisciplineMeta[] = [
  {
    id: 'pintura',
    index: '01',
    name: 'Quadros Artísticos & Pintura',
    shortName: 'Pintura',
    tagline: 'Do pigmento mineral ao traço fluido em GPU',
    accent: '#D94E28',
    washLabel: 'Ocre Quente & Terracota Aquarela',
    innovationAxis: 'Ótica, perspectiva cônica e simulação física de pigmentos',
    keyTools: ['Óleo & Aquarela', 'Câmara Escura', 'Kubelka-Munk', 'Shaders GLSL'],
    description:
      'A tela bidimensional foi o primeiro laboratório de realidade virtual da humanidade: cada ruptura de pincelada, luz e perspectiva abriu caminho para toda a computação visual.',
    heroImage: '/images/curated/painting-museum-1.jpg',
    showcaseImages: [
      {
        src: '/images/curated/painting-museum-1.jpg',
        caption: 'Salas clássicas & iluminação museológica natural',
        tag: 'MUSEOGRAFIA',
        artworkSlug: 'arquitetura-do-chiaroscuro',
      },
      {
        src: '/images/curated/painting-classic-2.jpg',
        caption: 'Composição renascentista e domínio do claro-escuro',
        tag: 'CHIAROSCURO',
        artworkSlug: 'composicao-renascentista-afresco',
      },
      {
        src: '/images/curated/painting-starry-night.jpg',
        caption: 'A Noite Estrelada (Van Gogh) — pinceladas em vórtice atmosférico',
        tag: 'VAN GOGH',
        artworkSlug: 'a-noite-estrelada-van-gogh',
      },
      {
        src: '/images/curated/painting-pearl-earring.jpg',
        caption: 'Moça com Brinco de Pérola (Vermeer) — luz íntima e realismo holandês',
        tag: 'VERMEER',
        artworkSlug: 'moca-com-brinco-de-perola',
      },
    ],
  },
  {
    id: 'modelagem-3d',
    index: '02',
    name: 'Modelagem 3D & Escultura Espacial',
    shortName: 'Modelagem 3D',
    tagline: 'Geometria topológica, vidro dicroico e luz física',
    accent: '#1E5A7A',
    washLabel: 'Azul Gelo & Lavanda Mineral',
    innovationAxis: 'NURBS, Subdivisão Catmull-Clark, PBR e Path Tracing',
    keyTools: ['Blender / ZBrush', 'Three.js & WebGL', 'Houdini Procedural', 'Shaders PBR'],
    description:
      'Quando o mármore ganhou coordenadas XYZ, a escultura deixou de obedecer à gravidade e passou a refratar luz em tempo real direto no navegador.',
    heroImage: '/images/generated/sculpture-3d-glass.jpg',
    showcaseImages: [
      {
        src: '/images/generated/sculpture-3d-glass.jpg',
        caption: 'Escultura paramétrica em vidro dicroico e latão escovado',
        tag: 'PBR / CAUSTICS',
        artworkSlug: 'escultura-topologica-nurbs',
      },
      {
        src: '/images/curated/sculpture-blender-viewport.jpg',
        caption: 'Blender 3D Viewport — topologia, malha editável e cena em tempo real',
        tag: 'BLENDER 3D',
        artworkSlug: 'blender-3d-viewport',
      },
      {
        src: '/images/curated/sculpture-blender-sculpt.jpg',
        caption: 'Escultura digital e subdivisão orgânica no Sculpt Mode do Blender',
        tag: 'BLENDER SCULPT',
        artworkSlug: 'blender-sculpt-mode',
      },
      {
        src: '/images/curated/sculpture-3d-3.jpg',
        caption: 'Superfícies fluidas com iluminação global cromática',
        tag: 'SHADER 3D',
        artworkSlug: 'materia-e-luz-pbr',
      },
    ],
  },
  {
    id: 'video-games',
    index: '03',
    name: 'Video Games como Obra Total',
    shortName: 'Video Games',
    tagline: 'Arquitetura navegável, pixel art e mundos que respondem a você',
    accent: '#2F6B55',
    washLabel: 'Menta Celadon & Sálvia Luminosa',
    innovationAxis: 'Iluminação global dinâmica, trilha adaptativa e worldbuilding interativo',
    keyTools: ['Unreal / Godot', 'Audio Middleware', 'Voxel Raymarching', 'Cel-Shading'],
    description:
      'Os video games sintetizam pintura, escultura 3D, cinema, literatura e música em uma única obra que só se completa quando suas mãos assumem o controle.',
    heroImage: '/images/icons/game-zelda.jpg',
    showcaseImages: [
      {
        src: '/images/icons/game-zelda.jpg',
        caption: 'The Legend of Zelda: mundo aberto contemplativo e design ambiental',
        tag: 'ZELDA / AVENTURA',
        artworkSlug: 'the-legend-of-zelda',
      },
      {
        src: '/images/curated/game-arcade-1.jpg',
        caption: 'Pac-Man & Arcades: o nascimento da iconografia interativa em pixel',
        tag: 'PAC-MAN / ARCADE',
        artworkSlug: 'pac-man-arcade',
      },
      {
        src: '/images/icons/game-gta.jpg',
        caption: 'Grand Theft Auto V: sátira urbana e simulação cinematográfica de cidade viva',
        tag: 'GTA V / SANDBOX',
        artworkSlug: 'grand-theft-auto-v',
      },
    ],
  },
  {
    id: 'musica',
    index: '04',
    name: 'Música & Arquitetura Sonora',
    shortName: 'Música',
    tagline: 'Esculpir o tempo através de síntese modular e harmonia espacial',
    accent: '#D96B27',
    washLabel: 'Pêssego Dourado & Âmbar Suave',
    innovationAxis: 'Síntese modular, análise espectral e áudio espacial 360°',
    keyTools: ['Eurorack Modular', 'Web Audio API', 'Dolby Atmos', 'Canvas 2D FFT'],
    description:
      'Da notação polifônica às ondas sintetizadas em tempo real no navegador, a música converte vibração invisível em geometria emocional.',
    heroImage: '/images/curated/music-synth-1.jpg',
    showcaseImages: [
      {
        src: '/images/curated/music-synth-1.jpg',
        caption: 'Disco 01 · Piano Noturno & Teclados Clássicos',
        tag: 'PIANO CLÁSSICO',
        artworkSlug: 'piano-noturno-composicao',
      },
      {
        src: '/images/icons/music-mozart.jpg',
        caption: 'Disco 02 · Violino & Cordas (Estações de Concerto)',
        tag: 'VIOLINO SOLO',
        artworkSlug: 'violino-e-cordas-concerto',
      },
      {
        src: '/images/curated/music-stage-3.jpg',
        caption: 'Disco 03 · Cravo, Órgão & Tocata Sinfônica',
        tag: 'CLÁSSICO SINFÔNICO',
        artworkSlug: 'cravo-orgao-sinfonico',
      },
    ],
  },
  {
    id: 'animes',
    index: '05',
    name: 'Animes & Animação Quadro a Quadro',
    shortName: 'Animes',
    tagline: 'Sakuga, fundos em guache e o milagre cinético dos 12 quadros',
    accent: '#B8426B',
    washLabel: 'Rosa Sakura & Lilás Aquarelado',
    innovationAxis: 'Sakuga, impact frames, câmera multi-plano e composição 2D/3D',
    keyTools: ['Genga (Keyframes)', 'Fundos em Guache', 'Toon Shaders', 'Remotion Cadence'],
    description:
      'Nos animes, a limitação de quadros vira poesia pura: nuvens pintadas à mão, distorções expressivas e energia que o fotorrealismo jamais captura.',
    heroImage: '/images/icons/anime-dbz.jpg',
    showcaseImages: [
      {
        src: '/images/icons/anime-dbz.jpg',
        caption: 'Dragon Ball Z: o anime shonen mais influente da história mundial',
        tag: 'DRAGON BALL Z',
        artworkSlug: 'dragon-ball-z',
      },
      {
        src: '/images/icons/anime-tezuka.jpg',
        caption: 'Osamu Tezuka (Astro Boy): o pai do mangá e da animação japonesa moderna',
        tag: 'MANGÁ · TEZUKA',
        artworkSlug: 'osamu-tezuka-astro-boy',
      },
      {
        src: '/images/icons/anime-storyboard.png',
        caption: 'Ekonte (Storyboard): enquadramento, timing e direção antes de animar',
        tag: 'STORYBOARD',
        artworkSlug: 'ekonte-storyboard-anime',
      },
      {
        src: '/images/icons/anime-spirited.jpg',
        caption: 'A Viagem de Chihiro: obra-prima vencedora do Oscar de Melhor Animação',
        tag: 'CHIHIRO · OSCAR',
        artworkSlug: 'a-viagem-de-chihiro',
      },
    ],
  },
  {
    id: 'filmes',
    index: '06',
    name: 'Filmes & Cinematografia',
    shortName: 'Filmes',
    tagline: 'Lentes anamórficas, color grading e produção virtual em LED',
    accent: '#34597A',
    washLabel: 'Azul Ardósia & Sépia Luminoso',
    innovationAxis: 'Ótica anamórfica 2.39:1, ACES color pipeline e Volumes LED',
    keyTools: ['Lentes Anamórficas', 'Color Grading ACES', 'Motion Control', 'LED Volumes'],
    description:
      'Do celuloide aos palcos virtuais com rastreamento de câmera em tempo real, o cinema redefiniu como enxergamos ritmo, luz e memória coletiva.',
    heroImage: '/images/generated/cinema-anamorphic-set.jpg',
    showcaseImages: [
      {
        src: '/images/generated/cinema-anamorphic-set.jpg',
        caption: 'Lente anamórfica e luz de recorte tungstênio no set',
        tag: '2.39:1 SCOPE',
        artworkSlug: 'otica-anamorfica-e-cor',
      },
      {
        src: '/images/curated/cinema-camera-1.jpg',
        caption: 'Engenharia ótica de precisão e movimento de câmera',
        tag: 'CAPTURA',
        artworkSlug: 'volume-led-producao-virtual',
      },
      {
        src: '/images/curated/cinema-lens-2.jpg',
        caption: 'Vidro esculpido e profundidade de campo emocional',
        tag: 'ÓTICA',
        artworkSlug: 'profundidade-de-campo-cinema',
      },
      {
        src: '/images/curated/cinema-screen-3.jpg',
        caption: 'A sala escura como arquitetura coletiva de sonho',
        tag: 'PROJEÇÃO',
        artworkSlug: 'sala-escura-projecao',
      },
    ],
  },
  {
    id: 'series',
    index: '07',
    name: 'Séries & Dramaturgia Serializada',
    shortName: 'Séries',
    tagline: 'Catedrais narrativas episódicas e aberturas de design icônicas',
    accent: '#5F6E3D',
    washLabel: 'Sálvia Oliva & Champanhe Solar',
    innovationAxis: 'Worldbuilding de longo fôlego, cenografia simétrica e title sequences',
    keyTools: ['Bíblias Visuais', 'Title Sequences', 'Cenografia Autoral', 'Leitmotiv Sonoro'],
    description:
      'As séries transformaram a televisão em romance audiovisual complexo, com design de produção obsessivo e aberturas dignas de museu gráfico.',
    heroImage: '/images/icons/series-got-hbo.jpg',
    showcaseImages: [
      {
        src: '/images/icons/series-got-hbo.jpg',
        caption: 'Game of Thrones (HBO): épico político, fotografia cinematográfica e escala monumental',
        tag: 'GAME OF THRONES',
        artworkSlug: 'game-of-thrones-hbo',
      },
      {
        src: '/images/icons/series-breaking.jpg',
        caption: 'Breaking Bad: arco moral cirúrgico e simbolismo cromático por episódio',
        tag: 'BREAKING BAD',
        artworkSlug: 'breaking-bad-amc',
      },
      {
        src: '/images/icons/series-stranger.jpg',
        caption: 'Stranger Things: atmosfera retrô-sobrenatural e sintetizadores icônicos',
        tag: 'STRANGER THINGS',
        artworkSlug: 'stranger-things-netflix',
      },
      {
        src: '/images/icons/series-twd.jpg',
        caption: 'The Walking Dead (AMC): tensão sobrevivencialista, maquiagem prática e drama coral',
        tag: 'THE WALKING DEAD',
        artworkSlug: 'the-walking-dead-amc',
      },
    ],
  },
  {
    id: 'livros',
    index: '08',
    name: 'Livros & Literatura Experimental',
    shortName: 'Livros',
    tagline: 'Tipografia espacial, livros-objeto e ficção especulativa',
    accent: '#8F3D3D',
    washLabel: 'Marfim Antigo & Rosé Editorial',
    innovationAxis: 'Literatura ergódica, grid suíço e hipertexto especulativo',
    keyTools: ['Tipos & Serifa', 'Encadernação', 'Diagramação Ousada', 'Hiperliteratura'],
    description:
      'Todo livro é uma interface de telepatia portátil. Quando a diagramação rompe a linha reta, a página vira escultura, mapa e labirinto.',
    heroImage: '/images/generated/ergodic-book-spread.jpg',
    showcaseImages: [
      {
        src: '/images/icons/book-got-illus.jpg',
        caption: 'O Trono de Ferro — ilustração de Marc Simonetti para A Guerra dos Tronos',
        tag: 'WESTEROS · ILUSTRAÇÃO',
        artworkSlug: 'a-guerra-dos-tronos-livro',
      },
      {
        src: '/images/icons/book-1984-illus.jpg',
        caption: 'Vigilância e Grande Irmão — ilustração editorial de 1984 (George Orwell)',
        tag: '1984 · ILUSTRAÇÃO',
        artworkSlug: '1984-george-orwell',
      },
      {
        src: '/images/icons/book-hamlet-illus.jpg',
        caption: 'Ofélia (John Everett Millais) — pintura inspirada em Hamlet de Shakespeare',
        tag: 'HAMLET · ILUSTRAÇÃO',
        artworkSlug: 'hamlet-william-shakespeare',
      },
      {
        src: '/images/icons/book-quixote-illus.jpg',
        caption: 'Os Moinhos de Vento — gravura clássica de Gustave Doré para Dom Quixote',
        tag: 'DOM QUIXOTE · DORÉ',
        artworkSlug: 'dom-quixote-cervantes',
      },
    ],
  },
  {
    id: 'arte-generativa',
    index: '09',
    name: 'Arte Generativa & Instalações',
    shortName: 'Generativa',
    tagline: 'Código criativo, atratores caóticos e museus sinestésicos',
    accent: '#1D7A82',
    washLabel: 'Turquesa Água & Íris Cristalina',
    innovationAxis: 'Sistemas de partículas, Canvas 2D/WebGL e cinema programático',
    keyTools: ['GLSL Shaders', 'Canvas 2D', 'Remotion', 'Instalações Interativas'],
    description:
      'Na arte generativa, o artista escreve as leis de um universo em miniatura e convida o público a caminhar dentro da matemática viva.',
    heroImage: '/images/generated/generative-prism-room.jpg',
    showcaseImages: [
      {
        src: '/images/generated/generative-prism-room.jpg',
        caption: 'Instalação luminosa com ondas cáusticas sobre arquitetura clara',
        tag: 'INSTALAÇÃO',
        artworkSlug: 'atratores-estranhos-webgl',
      },
      {
        src: '/images/curated/generative-light-1.jpg',
        caption: 'Projeções arquitetônicas responsivas ao movimento humano',
        tag: 'PROJEÇÃO',
        artworkSlug: 'projecoes-arquitetonicas-responsivas',
      },
      {
        src: '/images/curated/generative-light-2.jpg',
        caption: 'Campos de partículas e escultura espacial de luz pura',
        tag: 'ALGORITMO',
        artworkSlug: 'campos-particulas-luz-pura',
      },
    ],
  },
];

export const ARTWORKS: ArtworkEntry[] = [
  // ===================== 01. PINTURA =====================
  {
    slug: 'arquitetura-do-chiaroscuro',
    catalogCode: 'AN-01 / PIN',
    title: 'Salas Clássicas & Iluminação Museológica',
    subtitle: 'Como o espaço arquitetônico de museus potencializa o contraste e a leitura cromática',
    discipline: 'pintura',
    era: 'Barroco → Museografia Moderna',
    yearLabel: '1600 — 2026',
    creatorOrMovement: 'Louvre, Uffizi & Curadoria de Luz Natural',
    innovationLeap: 'Iluminação zenital controlada que revela veladuras a óleo sem ofuscar pigmentos',
    summary:
      'A forma como telas são emolduradas e iluminadas em galerias clássicas moldou os princípios modernos de contraste, hierarquia visual e espaço negativo.',
    editorialEssay: [
      'Em salas históricas como as galerias europeias, o posicionamento angular das telas frente à luz natural evita reflexos especulares sobre o verniz.',
      'Essa coreografia entre luz ambiente e ponto focal inspirou diretamente a iluminação de cenários 3D e interfaces digitais em camadas.',
    ],
    impactStats: [
      { label: 'Acervos Históricos', value: '+350 Salas' },
      { label: 'Temperatura Ideal', value: '3.000K — 4.200K' },
      { label: 'Preservação UV', value: '99,4% Filtrada' },
      { label: 'Legado Visual', value: 'Física de Luz PBR' },
    ],
    importanceHighlights: [
      { title: 'Gramática do Contraste', detail: 'Inaugurou a leitura direcional que guia o olhar do espectador em segundos.' },
      { title: 'Engenharia Ótica', detail: 'Clarabóias difusoras anteciparam as caixas de luz e estúdios fotográficos.' },
      { title: 'Herança Digital', detail: 'Interfaces de galerias web e renderizadores modernos emulam essa luz suave.' },
    ],
    technicalSpecs: [
      { label: 'Matriz Histórica', value: 'Óleo sobre tela & veladuras translúcidas' },
      { label: 'Herança Digital', value: 'Directional Key Light + HDRI Museum' },
      { label: 'Razão de Contraste', value: '14:1 (Alto alcance dramático)' },
      { label: 'Impacto Cross-Media', value: 'Cinema, Games & Museus Virtuais' },
    ],
    palette: ['#FAF1E4', '#8B261D', '#B58428', '#1A1715'],
    imageSrc: '/images/curated/painting-museum-1.jpg',
    imageAlt: 'Sala clássica de museu com telas emolduradas em parede carmesim',
    galleryImages: DISCIPLINES[0].showcaseImages,
    awwwardsScore: { design: '9.6', usability: '9.3', creativity: '9.7', content: '9.6' },
    featured: true,
  },
  {
    slug: 'composicao-renascentista-afresco',
    catalogCode: 'AN-02 / PIN',
    title: 'Composição Renascentista & Claro-Escuro',
    subtitle: 'Afrescos celestiais que dominaram profundidade espacial e volume anatômico',
    discipline: 'pintura',
    era: 'Renascimento & Barroco',
    yearLabel: '1508 — 1710',
    creatorOrMovement: 'Tiepolo, Michelangelo & Mestres da Perspectiva',
    innovationLeap: 'Projeção em abóbadas usando perspectiva trompe-l’oeil para simular céus infinitos',
    summary:
      'Mesmo séculos antes de câmeras ou GPU, artistas calculavam distorções curvas para que tetos físicos desaparecessem rumo ao infinito.',
    editorialEssay: [
      'Comparando a mesma composição em óleo denso e aquarela fluida, percebe-se como a transparência do pigmento muda completamente a respiração da imagem.',
    ],
    impactStats: [
      { label: 'Técnica', value: 'Óleo & Aquarela' },
      { label: 'Projeção', value: 'Trompe-l’œil 3D' },
      { label: 'Camadas', value: '8 a 15 Veladuras' },
      { label: 'Influência', value: 'Matte Painting Cinema' },
    ],
    importanceHighlights: [
      { title: 'Raiz do 3D Moderno', detail: 'Pontos de fuga e escorço criaram a geometria projetiva computadorizada.' },
      { title: 'Óleo × Aquarela', detail: 'O óleo constrói peso dramático; a aquarela captura luminosidade atmosférica.' },
      { title: 'Escala Monumental', detail: 'Coreografia com dezenas de figuras conduzindo o olho em espiral.' },
    ],
    technicalSpecs: [
      { label: 'Modelo Óptico', value: 'Kubelka-Munk (Mistura Subtrativa)' },
      { label: 'Composição', value: 'Pirâmide Barroca + Espiral Áurea' },
      { label: 'Material', value: 'Pigmentos minerais, óleo de linhaça & água' },
      { label: 'Aplicação Atual', value: 'Ilustração, Matte Painting & Concept Art' },
    ],
    palette: ['#FAF6EE', '#C87B49', '#5A7894', '#2C221E'],
    imageSrc: '/images/curated/painting-classic-2.jpg',
    imageAlt: 'Pintura clássica celestial com figuras e nuvens iluminadas',
    galleryImages: DISCIPLINES[0].showcaseImages,
    awwwardsScore: { design: '9.7', usability: '9.2', creativity: '9.8', content: '9.6' },
  },
  {
    slug: 'a-noite-estrelada-van-gogh',
    catalogCode: 'AN-03 / PIN',
    title: 'A Noite Estrelada (Vincent van Gogh)',
    subtitle: 'Turbilhões cromáticos que transformaram física de fluidos e céu noturno em emoção pura',
    discipline: 'pintura',
    era: 'Pós-Impressionismo',
    yearLabel: '1889 · Saint-Rémy',
    creatorOrMovement: 'Vincent van Gogh (MoMA, Nova York)',
    innovationLeap: 'Pinceladas direcionais espessas (impasto) cuja turbulência segue leis matemáticas reais de Kolmogorov',
    summary:
      'Pintada em junho de 1889, A Noite Estrelada abandonou a cópia fotográfica para transformar luz estelar e vento em movimento visível.',
    editorialEssay: [
      'Cientistas de dinâmica de fluidos comprovaram décadas depois que os redemoinhos do quadro replicam com precisão escalas de turbulência atmosférica.',
    ],
    impactStats: [
      { label: 'Ano da Obra', value: '1889' },
      { label: 'Acervo Atual', value: 'MoMA (Nova York)' },
      { label: 'Dimensões', value: '73,7 × 92,1 cm' },
      { label: 'Ícone Global', value: 'Top 3 do Mundo' },
    ],
    importanceHighlights: [
      { title: 'Física no Pincel', detail: 'Fluxos luminosos em azul cobalto, ultramarino e amarelo indiano antecipam campos vetoriais.' },
      { title: 'Pós-Impressionismo', detail: 'Inaugurou a primazia da expressão subjetiva sobre a fidelidade acadêmica.' },
      { title: 'Influência Audiovisual', detail: 'Referência direta para filmes pintados frame a frame como Com Amor, Van Gogh.' },
    ],
    technicalSpecs: [
      { label: 'Suporte', value: 'Óleo sobre tela com impasto pesado' },
      { label: 'Pigmentos', value: 'Azul Cobalto, Ultramarino & Amarelo Cádmio' },
      { label: 'Composição', value: 'Cipreste escuro ancorando turbilhão cósmico' },
      { label: 'Acervo', value: 'Museum of Modern Art (MoMA)' },
    ],
    palette: ['#1D3557', '#457B9D', '#F4D35E', '#FAF6EE'],
    imageSrc: '/images/curated/painting-starry-night.jpg',
    imageAlt: 'A Noite Estrelada de Vincent van Gogh',
    galleryImages: DISCIPLINES[0].showcaseImages,
    awwwardsScore: { design: '9.9', usability: '9.4', creativity: '10.0', content: '9.9' },
    featured: true,
  },
  {
    slug: 'moca-com-brinco-de-perola',
    catalogCode: 'AN-04 / PIN',
    title: 'Moça com Brinco de Pérola (Vermeer)',
    subtitle: 'A obra-prima do olhar suspenso e do reflexo especular em duas pinceladas',
    discipline: 'pintura',
    era: 'Século de Ouro Holandês',
    yearLabel: 'c. 1665 · Mauritshuis',
    creatorOrMovement: 'Johannes Vermeer (Haia, Países Baixos)',
    innovationLeap: 'Uso magistral de câmara escura ótica, pigmento lápis-lazúli raríssimo e especularidade viva no olho e na pérola',
    summary:
      'Chamada de “a Mona Lisa do Norte”, a tela prova como a economia extrema de traços diante de um fundo escuro cria presença quase cinematográfica.',
    editorialEssay: [
      'A famosa pérola na orelha não tem contorno desenhado: é apenas uma mancha branca suave e um pequeno reflexo do colarinho.',
    ],
    impactStats: [
      { label: 'Ano da Obra', value: 'c. 1665' },
      { label: 'Museu', value: 'Mauritshuis (Haia)' },
      { label: 'Pigmento Raro', value: 'Lápis-Lazúli Puro' },
      { label: 'Técnica', value: 'Ótica & Chiaroscuro' },
    ],
    importanceHighlights: [
      { title: 'O Poder do Olhar', detail: 'O giro repentino de cabeça e lábios entreabertos criam conexão imediata em close-up.' },
      { title: 'Segredo da Pérola', detail: 'Brilho realista obtido apenas com dois toques de branco de chumbo sem linhas pretas.' },
      { title: 'Iluminação Retrato', detail: 'Padrão ouro até hoje em fotografia de retrato e cinema intimista.' },
    ],
    technicalSpecs: [
      { label: 'Gênero', value: 'Tronie (Estudo expressivo holandês)' },
      { label: 'Dimensões', value: '44,5 × 39 cm (Óleo sobre tela)' },
      { label: 'Luz', value: 'Difusa lateral à esquerda sobre negro profundo' },
      { label: 'Destaque', value: 'Turbante em azul ultramarino natural' },
    ],
    palette: ['#18191D', '#2D6A9F', '#E9C46A', '#F4EBD9'],
    imageSrc: '/images/curated/painting-pearl-earring.jpg',
    imageAlt: 'Moça com Brinco de Pérola de Johannes Vermeer',
    galleryImages: DISCIPLINES[0].showcaseImages,
    awwwardsScore: { design: '9.9', usability: '9.4', creativity: '9.9', content: '9.8' },
  },

  // ===================== 02. MODELAGEM 3D =====================
  {
    slug: 'escultura-topologica-nurbs',
    catalogCode: 'AN-05 / 3D',
    title: 'Subdivisão Orgânica & Vidro Dicroico',
    subtitle: 'Da argila de Rodin às esculturas paramétricas refratando luz no navegador',
    discipline: 'modelagem-3d',
    era: 'Era Espacial Digital',
    yearLabel: '1978 — 2026',
    creatorOrMovement: 'Catmull-Clark Subdivision & Escultores 3D',
    innovationLeap: 'Superfícies suaves contínuas refratando luz física (caustics) em tempo real',
    summary:
      'A modelagem 3D libertou a escultura do peso e da gravidade, permitindo esculpir cristal, latão e luz cromática direto na tela.',
    editorialEssay: [
      'A subdivisão de malhas deu aos artistas um barro matemático preciso capaz de transitar entre peças industriais e curvas orgânicas.',
    ],
    impactStats: [
      { label: 'Marco Técnico', value: '1978 · Pixar / Utah' },
      { label: 'Algoritmo', value: 'Catmull-Clark SDF' },
      { label: 'Rendimento', value: '60–120 FPS WebGL' },
      { label: 'Uso', value: 'Design, VFX & AR' },
    ],
    importanceHighlights: [
      { title: 'Sem Limite Físico', detail: 'Vidro dicroico flutuante e formas impossíveis de fundir no mundo real.' },
      { title: 'Subdivisão Suave', detail: 'Transforma cubos simples em superfícies contínuas C2 sem facetas.' },
      { title: 'Web Espacial', detail: 'Three.js e React Three Fiber democratizaram o 3D direto no browser.' },
    ],
    technicalSpecs: [
      { label: 'Algoritmo Base', value: 'Catmull-Clark & NURBS' },
      { label: 'Topologia', value: 'Quad-flow limpo para deformação' },
      { label: 'Viewport Web', value: 'Three.js / R3F + Caustics' },
      { label: 'Saída Híbrida', value: 'Realidade Aumentada & Manufatura' },
    ],
    palette: ['#EEF1FA', '#1E5A7A', '#D94E28', '#B58428'],
    imageSrc: '/images/generated/sculpture-3d-glass.jpg',
    imageAlt: 'Escultura paramétrica em vidro dicroico e latão escovado',
    galleryImages: DISCIPLINES[1].showcaseImages,
    awwwardsScore: { design: '9.9', usability: '9.4', creativity: '9.8', content: '9.6' },
    featured: true,
  },
  {
    slug: 'blender-3d-viewport',
    catalogCode: 'AN-06 / 3D',
    title: 'Blender 3D Viewport & Pipeline Open Source',
    subtitle: 'A suíte gratuita que venceu um Oscar e transformou estúdios e artistas independentes',
    discipline: 'modelagem-3d',
    era: 'Revolução Open Source 3D',
    yearLabel: '1994 — 2026',
    creatorOrMovement: 'Blender Foundation (Ton Roosendaal) & Comunidade Global',
    innovationLeap: 'Viewport Eevee em tempo real + Path Tracer Cycles + Geometry Nodes procedurais em software aberto',
    summary:
      'O Blender democratizou o cinema 3D de ponta: do bloco inicial no viewport à animação Flow vencedora do Oscar em 2025.',
    editorialEssay: [
      'Com uma arquitetura modular onde modelagem poligonal, rig, simulação e composição convivem no mesmo viewport, um único artista pode dirigir mundos inteiros.',
    ],
    impactStats: [
      { label: 'Prêmio Máximo', value: 'Oscar 2025 (Flow)' },
      { label: 'Licença', value: '100% Open Source' },
      { label: 'Downloads/Ano', value: '+18 Milhões' },
      { label: 'Renderizadores', value: 'Cycles + Eevee' },
    ],
    importanceHighlights: [
      { title: 'Vitória no Oscar', detail: 'O filme animado Flow (2024) foi renderizado integralmente no Blender Eevee.' },
      { title: 'Geometry Nodes', detail: 'Árvores procedurais sem programação constroem cidades e naturezas vivas.' },
      { title: 'Grease Pencil', detail: 'Desenho 2D traçado diretamente dentro do espaço tridimensional.' },
    ],
    technicalSpecs: [
      { label: 'Software', value: 'Blender 4.x / 5.x (C++ / Python)' },
      { label: 'Viewport', value: 'Material Preview & Ray Tracing em tempo real' },
      { label: 'Modelagem', value: 'Poligonal, Modifiers, BMesh & Geometry Nodes' },
      { label: 'Indústria', value: 'Animação, Arquitetura, Games & Motion' },
    ],
    palette: ['#282C34', '#EA7600', '#3B82F6', '#FAF6EE'],
    imageSrc: '/images/curated/sculpture-blender-viewport.jpg',
    imageAlt: 'Interface do Blender 3D exibindo viewport de modelagem e materiais',
    galleryImages: DISCIPLINES[1].showcaseImages,
    awwwardsScore: { design: '9.7', usability: '9.6', creativity: '9.8', content: '9.7' },
  },
  {
    slug: 'blender-sculpt-mode',
    catalogCode: 'AN-07 / 3D',
    title: 'Blender Sculpt Mode & Argila Digital',
    subtitle: 'Escultura de milhões de polígonos com pincéis táteis, Dyntopo e Remesh instantâneo',
    discipline: 'modelagem-3d',
    era: 'Escultura Digital Contemporânea',
    yearLabel: '2019 — 2026',
    creatorOrMovement: 'Pablo Dobarro, Blender Sculpt Team & Character Artists',
    innovationLeap: 'Pincéis físicos de argila digital (Clay Strips, Cloth Brush) capazes de deformar milhões de vértices sem lag',
    summary:
      'O Sculpt Mode devolveu à computação gráfica o instinto artesanal do escultor moldando o barro com os dedos.',
    editorialEssay: [
      'Em vez de mover vértices isolados, o artista esculpe silhuetas, pregas de tecido e anatomia orgânica como se trabalhasse mármore líquido.',
    ],
    impactStats: [
      { label: 'Densidade', value: '+10M Polígonos' },
      { label: 'Tecnologia', value: 'Voxel Remesh + Dyntopo' },
      { label: 'Física Integrada', value: 'Cloth Brush ao vivo' },
      { label: 'Aplicação', value: 'Personagens & Criaturas' },
    ],
    importanceHighlights: [
      { title: 'Simulação de Tecido', detail: 'Pincéis dobram mantos e roupas interagindo com gravidade e colisão.' },
      { title: 'Escultura Sem Custo', detail: 'Desfaz a barreira financeira dos softwares proprietários para milhões de estudantes.' },
      { title: 'Ponte Físico-Digital', detail: 'Esculturas digitais saem direto para impressoras 3D de resina em altíssima definição.' },
    ],
    technicalSpecs: [
      { label: 'Modo', value: 'Blender Sculpt Mode + Multiresolution' },
      { label: 'Ferramentas', value: 'Grab, Clay Strips, Scrape, Pose Brush' },
      { label: 'Hardware', value: 'Mesa Digitalizadora com pressão (4096 níveis)' },
      { label: 'Fluxo Pós-Sculpt', value: 'Retopologia + Bake de Normal Maps PBR' },
    ],
    palette: ['#4D2D27', '#A45B49', '#25282E', '#FAF6EE'],
    imageSrc: '/images/curated/sculpture-blender-sculpt.jpg',
    imageAlt: 'Modo de escultura orgânica no Blender 3D (Suzanne)',
    galleryImages: DISCIPLINES[1].showcaseImages,
    awwwardsScore: { design: '9.6', usability: '9.4', creativity: '9.8', content: '9.6' },
  },
  {
    slug: 'materia-e-luz-pbr',
    catalogCode: 'AN-08 / 3D',
    title: 'Shaders Procedurais & Iluminação Cromática',
    subtitle: 'Quando matemática pura sintetiza vidro líquido, mármore e auroras espaciais',
    discipline: 'modelagem-3d',
    era: 'Renderização Baseada em Física',
    yearLabel: '2012 — 2026',
    creatorOrMovement: 'LookDev Artists & Shader Programmers',
    innovationLeap: 'Conservação física de energia luminosa e dispersão cromática descrita em código GLSL',
    summary:
      'Em vez de pintar texturas estáticas, artistas programam como cada micro-superfície reage a qualquer luz ou ângulo.',
    editorialEssay: [
      'A estética PBR uniu ótica física e poesia visual: o olho humano reconhece na hora quando refração e brilho obedece à natureza.',
    ],
    impactStats: [
      { label: 'Modelo', value: 'PBR Metal/Rough' },
      { label: 'Peso do Shader', value: '< 8 KB GLSL' },
      { label: 'Ruídos Base', value: 'Voronoi + Curl 3D' },
      { label: 'Destino', value: 'WebGL, Filmes & Design' },
    ],
    importanceHighlights: [
      { title: 'Matemática Invisível', detail: 'Funções de ruído criam ondas, cristais e superfícies orgânicas infinitas.' },
      { title: 'Iluminação Global', detail: 'Luz colorida ricocheteia entre objetos tingindo sombras naturalmente.' },
      { title: 'Leveza Extrema', detail: 'Materiais procedurais escalam para resolução 8K sem aumentar tamanho de download.' },
    ],
    technicalSpecs: [
      { label: 'Workflow', value: 'Metalness / Roughness + IOR' },
      { label: 'Ruídos', value: 'FBM, Simplex, Curl Noise' },
      { label: 'Linguagem', value: 'GLSL / OSL / Shader Graph' },
      { label: 'Cenário', value: 'Produto, WebGL & Arte Abstrata' },
    ],
    palette: ['#E4ECF8', '#34597A', '#0EA5E9', '#1A1715'],
    imageSrc: '/images/curated/sculpture-3d-3.jpg',
    imageAlt: 'Superfície fluida 3D azul com refração cromática',
    galleryImages: DISCIPLINES[1].showcaseImages,
    awwwardsScore: { design: '9.7', usability: '9.2', creativity: '9.8', content: '9.5' },
  },

  // ===================== 03. VIDEO GAMES =====================
  {
    slug: 'the-legend-of-zelda',
    catalogCode: 'AN-09 / GAME',
    title: 'The Legend of Zelda',
    subtitle: 'A invenção do mundo aberto contemplativo, onde a própria paisagem guia sua aventura',
    discipline: 'video-games',
    era: 'Obra de Arte Interativa Total',
    yearLabel: '1986 — 2026 · Nintendo',
    creatorOrMovement: 'Shigeru Miyamoto, Eiji Aonuma & Nintendo EPD',
    innovationLeap: 'Troca de setas artificiais no mapa por design de linhas de visão, física sistêmica e silêncio poético',
    summary:
      'Criada em 1986 e reinventada em Breath of the Wild (2017), a saga Zelda ensinou os jogos 3D a respeitar a curiosidade humana — transformando vento, colinas e música minimalista em narrativa.',
    editorialEssay: [
      'Enquanto muitos mundos abertos saturam a tela com ícones, Zelda posiciona montanhas, torres e santuários para que você decida para onde ir apenas olhando o horizonte.',
    ],
    impactStats: [
      { label: 'Nota Metacritic', value: '97 / 100 (BotW)' },
      { label: 'Nota IMDb (BotW)', value: '9.5 / 10' },
      { label: 'Vendas (BotW+TotK)', value: '+53 Milhões' },
      { label: 'Prêmio Principal', value: 'GOTY 2017 · TGA' },
    ],
    importanceHighlights: [
      { title: 'Revolução do Game Design', detail: 'Introduziu Z-Targeting em 1998 (Ocarina) e liberdade química/física total em 2017.' },
      { title: 'Música & Silêncio', detail: 'Notas esparsas de piano deixam o som da brisa e passos em Hyrule contarem a história.' },
      { title: 'Cel-Shading Atemporal', detail: 'Wind Waker e BotW provaram que estilização pictórica envelhece melhor que o fotorrealismo.' },
    ],
    technicalSpecs: [
      { label: 'Estúdio', value: 'Nintendo Entertainment Planning & Development' },
      { label: 'Pilares', value: 'Exploração orgânica, Física sistêmica & Trilha adaptativa' },
      { label: 'Recorde Crítico', value: 'Ocarina of Time detém 99/100 no Metacritic até hoje' },
      { label: 'Franquia Total', value: '+150 milhões de cópias vendidas no mundo' },
    ],
    palette: ['#E8F4ED', '#2F6B55', '#D4A338', '#1A1715'],
    imageSrc: '/images/icons/game-zelda.jpg',
    imageAlt: 'Link contemplando o horizonte vulcânico em The Legend of Zelda',
    galleryImages: DISCIPLINES[2].showcaseImages,
    awwwardsScore: { design: '9.9', usability: '9.8', creativity: '10.0', content: '9.9' },
    featured: true,
  },
  {
    slug: 'pac-man-arcade',
    catalogCode: 'AN-10 / GAME',
    title: 'Pac-Man (1980) & A Era Arcade',
    subtitle: 'Como um círculo amarelo sem fala criou o primeiro ícone pop universal dos videogames',
    discipline: 'video-games',
    era: 'Era de Ouro dos Arcades',
    yearLabel: '1980 · Namco (Japão)',
    creatorOrMovement: 'Toru Iwatani & Namco (Tóquio)',
    innovationLeap: 'Substituiu naves e guerra espacial por personagens carismáticos, labirinto cromático e IA individual para cada fantasma',
    summary:
      'Inspirado por uma pizza sem uma fatia, Toru Iwatani projetou o primeiro personagem-mascote da história digital e inaugurou o conceito de Power-Up e cutscene.',
    editorialEssay: [
      'Cada um dos quatro fantasmas (Blinky, Pinky, Inky e Clyde) possui uma personalidade algorítmica diferente — transformando matemática pura em comportamento vivo.',
    ],
    impactStats: [
      { label: 'Nota IMDb Clássico', value: '7.9 / 10' },
      { label: 'Receita Histórica', value: '+US$ 14 Bilhões' },
      { label: 'Ano de Estreia', value: 'Maio de 1980' },
      { label: 'Acervo', value: 'MoMA & Smithsonian' },
    ],
    importanceHighlights: [
      { title: 'Primeiro Mascote Pop', detail: 'Alcançou +94% de reconhecimento mundial e inspirou animações, músicas e cinema.' },
      { title: 'IA com Personalidade', detail: 'Fantasmas não perseguem aleatoriamente: cada cor usa estratégia própria de cerco.' },
      { title: 'Design de Inclusão', detail: 'Criado intencionalmente para atrair famílias e casais aos fliperamas em 1980.' },
    ],
    technicalSpecs: [
      { label: 'Hardware Original', value: 'Namco Pac-Man System (CPU Zilog Z80 3MHz)' },
      { label: 'Resolução Nativa', value: '224 × 288 pixels a 60 Hz' },
      { label: 'Inovações Criadas', value: 'Power Pellets, Intermissions (Cutscenes) & Labirinto' },
      { label: 'Legado Cultural', value: 'Peça permanente do MoMA de Nova York desde 2012' },
    ],
    palette: ['#12151A', '#FACC15', '#EF4444', '#22D3EE'],
    imageSrc: '/images/curated/game-arcade-1.jpg',
    imageAlt: 'Pac-Man exibido em console e monitor clássico de fliperama',
    galleryImages: DISCIPLINES[2].showcaseImages,
    awwwardsScore: { design: '9.8', usability: '9.7', creativity: '9.9', content: '9.6' },
  },
  {
    slug: 'grand-theft-auto-v',
    catalogCode: 'AN-11 / GAME',
    title: 'Grand Theft Auto V',
    subtitle: 'A obra audiovisual mais lucrativa do século: sátira americana e cidade viva simulada',
    discipline: 'video-games',
    era: 'Mundo Aberto Cinematográfico',
    yearLabel: '2013 — 2026 · Rockstar Games',
    creatorOrMovement: 'Sam Houser, Dan Houser & Rockstar North',
    innovationLeap: 'Troca dinâmica entre 3 protagonistas em tempo real, trilha original reativa inédita na série e simulação urbana de escala monumental',
    summary:
      'Ambientado em Los Santos, GTA V elevou o sandbox a um retrato mordaz da cultura midiática contemporânea, combinando direção de cinema com liberdade total de ação.',
    editorialEssay: [
      'Cada bairro de Los Santos reflete um microcosmo arquitetônico real da Califórnia — com dezenas de estações de rádio autorais, rotinas de NPCs e golpes cinemáticos multiângulo.',
    ],
    impactStats: [
      { label: 'Nota IMDb', value: '9.5 / 10' },
      { label: 'Metacritic', value: '97 / 100' },
      { label: 'Cópias Vendidas', value: '+205 Milhões' },
      { label: 'Prêmios', value: 'BAFTA & Spike GOTY' },
    ],
    importanceHighlights: [
      { title: 'Recorde da Indústria', detail: 'Faturou US$ 1 bilhão em apenas 3 dias e ultrapassou US$ 8 bilhões em receita vitalícia.' },
      { title: 'Três Pontos de Vista', detail: 'Michael, Franklin e Trevor mudam a perspectiva narrativa ao vivo sem telas de corte.' },
      { title: 'Cultura & Machinima', detail: 'Impulsionou servidores de roleplay (RP), criação de curtas e música urbana global.' },
    ],
    technicalSpecs: [
      { label: 'Motor Gráfico', value: 'RAGE Engine (Rockstar Advanced Game Engine)' },
      { label: 'Orçamento + Mkt', value: '~US$ 265 Milhões (marco de produção AAA)' },
      { label: 'Áudio', value: '+240 músicas licenciadas + Trilha interativa Tangerine Dream' },
      { label: 'Impacto Histórico', value: '2º jogo mais vendido de toda a história mundial' },
    ],
    palette: ['#F3EFE4', '#2F6B55', '#D94E28', '#1A1715'],
    imageSrc: '/images/icons/game-gta.jpg',
    imageAlt: 'Trio protagonista de Grand Theft Auto V em assalto cinematográfico',
    galleryImages: DISCIPLINES[2].showcaseImages,
    awwwardsScore: { design: '9.8', usability: '9.5', creativity: '9.8', content: '9.9' },
    featured: true,
  },

  // ===================== 04. MÚSICA =====================
  {
    slug: 'piano-noturno-composicao',
    catalogCode: 'AN-12 / MUS',
    title: 'Piano Noturno & Teclados Clássicos',
    subtitle: 'Da ressonância mecânica das cordas de Chopin e Debussy à polifonia Web Audio',
    discipline: 'musica',
    era: 'Romantismo → Arquitetura Sonora Digital',
    yearLabel: '1830 — 2026',
    creatorOrMovement: 'Chopin, Debussy, Nils Frahm & Síntese Harmônica',
    innovationLeap: 'Pedal de sustentação e harmônicos espaciais convertendo teclas percussivas em água fluida',
    summary:
      'O piano revolucionou a composição ocidental ao permitir que um único intérprete execute melodia, baixo e acordes simultaneamente com dinâmica infinita.',
    editorialEssay: [
      'No laboratório sonoro do capítulo, os arpejos do Piano Noturno se desdobram em três versões vivas: Polifonia Barroca, Synth Modular e Drone Atmos 360°.',
    ],
    impactStats: [
      { label: 'Extensão Vocal', value: '88 Teclas · 7 Oitavas' },
      { label: 'Síntese Web', value: '9 Motores Audio API' },
      { label: 'Mestres-Chave', value: 'Chopin · Debussy' },
      { label: 'Visualização', value: 'Osciloscópio FFT 2D' },
    ],
    importanceHighlights: [
      { title: 'Instrumento Orquestra', detail: 'Capaz de sussurrar um noturno íntimo ou preencher um teatro sem amplificação.' },
      { title: 'Cor no Harmônico', detail: 'Debussy tratava acordes como manchas de aquarela reverberando na sala.' },
      { title: 'Síntese Ao Vivo', detail: 'No navegador, osciladores e filtros replicam o decaimento natural do martelo no feltro.' },
    ],
    technicalSpecs: [
      { label: 'Timbre', value: 'Ondas Triângulo + Harmônicos pares + Reverb de Sala' },
      { label: 'Compasso', value: 'Arpejos românticos em Ré Menor / Fá Maior' },
      { label: 'Motor Local', value: 'Web Audio API (Zero arquivos externos pesados)' },
      { label: 'Escopo', value: '3 arranjos selecionáveis na hora' },
    ],
    palette: ['#FCF0E3', '#D96B27', '#B58428', '#1A1715'],
    imageSrc: '/images/curated/music-synth-1.jpg',
    imageAlt: 'Teclados musicais e sintetizadores analógicos em estúdio',
    galleryImages: DISCIPLINES[3].showcaseImages,
    awwwardsScore: { design: '9.7', usability: '9.6', creativity: '9.8', content: '9.7' },
    featured: true,
  },
  {
    slug: 'violino-e-cordas-concerto',
    catalogCode: 'AN-13 / MUS',
    title: 'Violino & Cordas: Estações de Concerto',
    subtitle: 'Arcos expressivos inspirados em Mozart e Vivaldi traduzidos em movimento espectral',
    discipline: 'musica',
    era: 'Clássico → Concertos Contemporâneos',
    yearLabel: '1725 — 2026',
    creatorOrMovement: 'Mozart, Vivaldi & Stradivarius (Cremona)',
    innovationLeap: 'Vibração contínua sem trastes permitindo micro-afinações humanas, vibrato vocal e passagens em 16 avos',
    summary:
      'Poucas invenções humanas atingiram a perfeição acústica tão cedo quanto os violinos de Cremona — cuja madeira ressonante continua imbatível há três séculos.',
    editorialEssay: [
      'A resposta contínua do arco sobre a corda faz do violino o espelho sonoro mais próximo da voz humana na história da música.',
    ],
    impactStats: [
      { label: 'Luthieria Ápice', value: 'Cremona · Séc. XVII' },
      { label: 'Valor Stradivarius', value: 'Até US$ 15M' },
      { label: 'Alcance', value: '4+ Oitavas Expressivas' },
      { label: 'Destaque Web', value: 'Modulação Sawtooth+LPF' },
    ],
    importanceHighlights: [
      { title: 'Engenharia Acústica', detail: 'As aberturas em “f” e a caixa harmônica projetam som com eficiência quase perfeita.' },
      { title: 'Virtuosismo Narrativo', detail: 'As Quatro Estações de Vivaldi inauguraram a música programática — som contando imagens.' },
      { title: 'Cinema & Emoção', detail: 'Naipe central em 90% das trilhas sinfônicas marcantes do cinema e games.' },
    ],
    technicalSpecs: [
      { label: 'Timbre Síntese', value: 'Sawtooth filtrada com envelope doce + Vibrato LFO' },
      { label: 'Repertório Base', value: 'Temas clássicos em Lá Menor & Sol Maior' },
      { label: 'Visual', value: 'Disco 02 giratório interativo' },
      { label: 'Arranjos', value: 'Polifonia Barroca, Synth Modular e Drone 360°' },
    ],
    palette: ['#F9EDE2', '#A85124', '#1E5A7A', '#1A1715'],
    imageSrc: '/images/icons/music-mozart.jpg',
    imageAlt: 'Retrato clássico de Wolfgang Amadeus Mozart em concertos',
    galleryImages: DISCIPLINES[3].showcaseImages,
    awwwardsScore: { design: '9.6', usability: '9.5', creativity: '9.7', content: '9.7' },
  },
  {
    slug: 'cravo-orgao-sinfonico',
    catalogCode: 'AN-14 / MUS',
    title: 'Cravo, Órgão & Tocata Sinfônica',
    subtitle: 'A arquitetura matemática de Johann Sebastian Bach aplicada à música eletrônica moderna',
    discipline: 'musica',
    era: 'Barroco → Eletro-Sinfônico',
    yearLabel: '1700 — 2026',
    creatorOrMovement: 'J. S. Bach, Wendy Carlos & Hans Zimmer',
    innovationLeap: 'Fugas contrapontísticas onde quatro vozes independentes formam uma catedral geométrica no tempo',
    summary:
      'Bach escreveu a gramática matemática da música ocidental — tão precisa que hoje alimenta sintetizadores modulares e inteligência musical.',
    editorialEssay: [
      'Em 1968, Wendy Carlos gravou Bach integralmente no sintetizador Moog, provando que o contraponto barroco já era música eletrônica esperando energia elétrica.',
    ],
    impactStats: [
      { label: 'Obra Ícone', value: 'Tocata e Fuga BWV 565' },
      { label: 'Marco Synth', value: 'Switched-On Bach (1968)' },
      { label: 'Prêmios Moog Album', value: '3 Grammys' },
      { label: 'Vozes Simultâneas', value: 'Até 6 em Fuga' },
    ],
    importanceHighlights: [
      { title: 'Código Antes do Código', detail: 'Inversões, cânones e contraponto antecipam algoritmos recursivos modernos.' },
      { title: 'Cravo & Órgão', detail: 'Ataque incisivo do cravo somado à sustentação monumental dos tubos de órgão.' },
      { title: 'Cinema Contemporâneo', detail: 'Hans Zimmer usa órgãos de catedral em Interestelar e fugas em blockbusters.' },
    ],
    technicalSpecs: [
      { label: 'Timbre Síntese', value: 'Ataque metálico de cravo + Sub-grave de órgão' },
      { label: 'Estrutura', value: 'Fuga em Ré Menor e acordes contrapontísticos' },
      { label: 'Visual', value: 'Disco 03 & Espetro em tempo real' },
      { label: 'Experiência', value: 'Clique no disco no Cap. 04 para ouvir ao vivo' },
    ],
    palette: ['#FAE6D8', '#D94E28', '#34597A', '#1A1715'],
    imageSrc: '/images/curated/music-stage-3.jpg',
    imageAlt: 'Palco iluminado para apresentação sinfônica e sonora',
    galleryImages: DISCIPLINES[3].showcaseImages,
    awwwardsScore: { design: '9.5', usability: '9.4', creativity: '9.8', content: '9.6' },
  },

  // ===================== 05. ANIMES =====================
  {
    slug: 'dragon-ball-z',
    catalogCode: 'AN-15 / ANI',
    title: 'Dragon Ball Z (1989 — 1996)',
    subtitle: 'A obra de Akira Toriyama que exportou a linguagem shonen e o ritmo sakuga ao planeta inteiro',
    discipline: 'animes',
    era: 'Era de Ouro da Animação Japonesa',
    yearLabel: '1989 — 1996 · Toei Animation',
    creatorOrMovement: 'Akira Toriyama (Mangá) & Toei Animation',
    innovationLeap: 'Coreografias aéreas em alta velocidade, linhas de ação dinâmicas e uso icônico de impact frames explosivos',
    summary:
      'Dragon Ball Z transformou anime em fenômeno cultural global: ensinou gerações inteiras o poder da quadrinização clara de Toriyama, dos gritos carregados de energia e da superação dramática.',
    editorialEssay: [
      'A maestria de Akira Toriyama em guiar o olhar do leitor sem excesso de texto permitiu que adaptações da Toei criassem lutas icônicas reconhecidas do Brasil ao Japão.',
    ],
    impactStats: [
      { label: 'Nota IMDb', value: '8.8 / 10' },
      { label: 'Vendas do Mangá', value: '+260 Milhões' },
      { label: 'Episódios DBZ', value: '291 Episódios' },
      { label: 'Países Exibidos', value: '+80 Países' },
    ],
    importanceHighlights: [
      { title: 'DNA do Shonen Moderno', detail: 'Influenciou diretamente Naruto, One Piece, Bleach, Jujutsu Kaisen e milhares de artistas.' },
      { title: 'Revolução na Coreografia', detail: 'Serras, ondas de choque, teletransportes e auras douradas criaram novos padrões visuais.' },
      { title: 'Impacto Global & Brasil', detail: 'Quebrou recordes de audiência na América Latina e impulsionou toda a indústria de dublagem.' },
    ],
    technicalSpecs: [
      { label: 'Autor Original', value: 'Akira Toriyama (Weekly Shonen Jump)' },
      { label: 'Estúdio', value: 'Toei Animation (Animação em Cel Analógico)' },
      { label: 'Trilha Sonora', value: 'Shunsuke Kikuchi & Hironobu Kageyama' },
      { label: 'Marco Histórico', value: 'Uma das franquias de mídia mais lucrativas da história (+US$ 24 bi)' },
    ],
    palette: ['#FFF2E2', '#EA580C', '#2563EB', '#1A1715'],
    imageSrc: '/images/icons/anime-dbz.jpg',
    imageAlt: 'Goku e Guerreiros Z em cena clássica de Dragon Ball Z',
    galleryImages: DISCIPLINES[4].showcaseImages,
    awwwardsScore: { design: '9.8', usability: '9.5', creativity: '9.9', content: '9.9' },
    featured: true,
  },
  {
    slug: 'osamu-tezuka-astro-boy',
    catalogCode: 'AN-16 / ANI',
    title: 'Osamu Tezuka & Astro Boy',
    subtitle: 'O “Deus do Mangá” que inventou o modelo televisivo moderno da animação japonesa',
    discipline: 'animes',
    era: 'Fundação do Mangá & Anime Moderno',
    yearLabel: '1952 — 1963 · Mushi Production',
    creatorOrMovement: 'Osamu Tezuka (Tetsuwan Atom / Astro Boy)',
    innovationLeap: 'Trouxe cortes cinematográficos para os quadrinhos e criou a “animação limitada” (8–12 fps) que tornou séries semanais viáveis',
    summary:
      'Sem Osamu Tezuka, o anime como conhecemos simplesmente não existiria: ele definiu desde os grandes olhos expressivos até o formato de estúdio semanal em Tóquio.',
    editorialEssay: [
      'Com Astro Boy em 1963, Tezuka provou que enquadramentos inteligentes, reuso estratégico de células e roteiros humanistas superavam orçamentos gigantes de Hollywood.',
    ],
    impactStats: [
      { label: 'Nota IMDb (1963)', value: '7.5 / 10' },
      { label: 'Obras Criadas', value: '+700 Títulos' },
      { label: 'Páginas Desenhadas', value: '+150.000 Págs.' },
      { label: 'Título Histórico', value: 'Pai do Mangá' },
    ],
    importanceHighlights: [
      { title: 'Cinema no Papel', detail: 'Introduziu ângulos baixos, close-ups emocionais e zoom no mangá já em 1947.' },
      { title: 'Animação Limitada', detail: 'Criou o fluxo de 24 minutos semanais que moldou toda a TV japonesa até hoje.' },
      { title: 'Temas Profundos', detail: 'Astro Boy discutia direitos de robôs, empatia e guerra décadas antes do cyberpunk.' },
    ],
    technicalSpecs: [
      { label: 'Estreia Anime TV', value: '1º de Janeiro de 1963 (Fuji TV)' },
      { label: 'Estúdio Fundador', value: 'Mushi Production (Tóquio)' },
      { label: 'Exibição EUA', value: 'Primeiro anime exibido em rede americana (NBC)' },
      { label: 'Legado Direto', value: 'Kimba, Dororo, Black Jack & toda a indústria atual' },
    ],
    palette: ['#F4EFE6', '#D94E28', '#1E5A7A', '#1A1715'],
    imageSrc: '/images/icons/anime-tezuka.jpg',
    imageAlt: 'Capa clássica de Astro Boy criada por Osamu Tezuka',
    galleryImages: DISCIPLINES[4].showcaseImages,
    awwwardsScore: { design: '9.7', usability: '9.4', creativity: '10.0', content: '9.8' },
  },
  {
    slug: 'ekonte-storyboard-anime',
    catalogCode: 'AN-17 / ANI',
    title: 'Ekonte (Storyboard) & Direção de Episódio',
    subtitle: 'O projeto arquitetônico desenhado à mão que decide câmera, tempo e emoção antes da animação',
    discipline: 'animes',
    era: 'Linguagem Cinematográfica Japonesa',
    yearLabel: '1958 — 2026',
    creatorOrMovement: 'Hayao Miyazaki, Hideaki Anno, Makoto Shinkai & Diretores',
    innovationLeap: 'Planta técnica que crava segundos e frames exatos de cada corte, diálogo e movimento de câmera (pan, truck, tilt)',
    summary:
      'Antes de um único quadro final existir, o diretor desenha cerca de 300 planos no caderno Ekonte — a verdadeira coluna vertebral cinematográfica de qualquer anime.',
    editorialEssay: [
      'No Studio Ghibli, Hayao Miyazaki escrevia e desenhava todo o Ekonte pessoalmente para garantir respiração poética e silêncios perfeitamente cronometrados.',
    ],
    impactStats: [
      { label: 'Planos / Episódio', value: '~300 Cortes' },
      { label: 'Precisão Temporal', value: '24 Frames / seg' },
      { label: 'Duração Média', value: '24 Minutos' },
      { label: 'Fase da Obra', value: 'Etapa 03 do Anime' },
    ],
    importanceHighlights: [
      { title: 'Direção no Lápis', detail: 'Define lente, foco, velocidade de movimento e ponto de entrada da música.' },
      { title: 'Economia Inteligente', detail: 'Decide onde concentrar orçamento de sakuga e onde usar planos contemplativos.' },
      { title: 'Assinatura Autoral', detail: 'É comparando Ekontes que se reconhece um plano de Miyazaki ou Kon Satoshi.' },
    ],
    technicalSpecs: [
      { label: 'Colunas do Ekonte', value: 'Número do Corte · Quadro · Ação · Som · Duração (seg+frm)' },
      { label: 'Termos Japoneses', value: 'PAN (Panorâmica), TU (Track Up / Zoom in), FI/FO (Fade)' },
      { label: 'Autoria Clássica', value: 'Nausicaä, Akira, Evangelion & Suzume' },
      { label: 'Próximo Passo', value: 'Segue direto para Layout & Folhas Genga' },
    ],
    palette: ['#F7EFE2', '#B8426B', '#5A524B', '#1A1715'],
    imageSrc: '/images/icons/anime-storyboard.png',
    imageAlt: 'Storyboard Ekonte desenhado à mão por Hayao Miyazaki com anotações técnicas',
    galleryImages: DISCIPLINES[4].showcaseImages,
    awwwardsScore: { design: '9.8', usability: '9.5', creativity: '9.8', content: '9.9' },
  },
  {
    slug: 'a-viagem-de-chihiro',
    catalogCode: 'AN-18 / ANI',
    title: 'A Viagem de Chihiro (Spirited Away)',
    subtitle: 'Obra-prima do Studio Ghibli e único filme em animação tradicional 2D a vencer o Oscar no século XXI',
    discipline: 'animes',
    era: 'Cinema de Animação Tradicional',
    yearLabel: '2001 · Studio Ghibli',
    creatorOrMovement: 'Hayao Miyazaki, Toshio Suzuki & Studio Ghibli',
    innovationLeap: 'Fusão arrebatadora de fundos pintados em guache à mão, ritmo contemplativo (“ma”) e folclore xintoísta universal',
    summary:
      'A jornada de Chihiro pela casa de banhos dos espíritos redefiniu o prestígio mundial dos animes, arrecadou o maior prêmio de Berlim e conquistou o Oscar de Melhor Animação.',
    editorialEssay: [
      'A cena do trem sobre o mar alagado ao pôr do sol é o manifesto de Miyazaki: silêncio, nuvens pintadas a pincel e Joe Hisaishi ao piano valem mais do que mil explosões.',
    ],
    impactStats: [
      { label: 'Nota IMDb', value: '8.6 / 10 (Top 35)' },
      { label: 'Bilheteria Global', value: '+US$ 395 Milhões' },
      { label: 'Prêmio Principal', value: 'Oscar + Urso de Ouro' },
      { label: 'Desenhos à Mão', value: '+112.000 Cels' },
    ],
    importanceHighlights: [
      { title: 'Oscar & Berlim 2002/2003', detail: 'Único anime 2D vencedor do Oscar de Melhor Longa de Animação + Urso de Ouro em Berlim.' },
      { title: 'Maestria em Guache', detail: 'Cada ambiente da casa de banhos possui textura física, reflexo aquático e profundidade artesanal.' },
      { title: 'O Conceito de “Ma”', detail: 'Pausas intencionais onde a personagem apenas respira e olha a paisagem antes de agir.' },
    ],
    technicalSpecs: [
      { label: 'Diretor & Roteiro', value: 'Hayao Miyazaki (Studio Ghibli)' },
      { label: 'Música', value: 'Joe Hisaishi (Tema “One Summer’s Day”)' },
      { label: 'Duração', value: '125 Minutos · Pintura tradicional + Composição digital' },
      { label: 'Legado Cultural', value: 'Eleito por críticos da BBC um dos maiores filmes do século XXI' },
    ],
    palette: ['#FCEBF1', '#B8426B', '#D96B27', '#1A1715'],
    imageSrc: '/images/icons/anime-spirited.jpg',
    imageAlt: 'Pôster oficial de A Viagem de Chihiro do Studio Ghibli',
    galleryImages: DISCIPLINES[4].showcaseImages,
    awwwardsScore: { design: '10.0', usability: '9.6', creativity: '10.0', content: '10.0' },
    featured: true,
  },

  // ===================== 06. FILMES =====================
  {
    slug: 'otica-anamorfica-e-cor',
    catalogCode: 'AN-19 / FILM',
    title: 'Lente Anamórfica 2.39:1 & Color Grading ACES',
    subtitle: 'Como vidro esculpido e ciência de cor transformam cada frame cinematográfico em pintura viva',
    discipline: 'filmes',
    era: 'Cinematografia Moderna',
    yearLabel: '1953 — 2026',
    creatorOrMovement: 'Diretores de Fotografia (Roger Deakins, Hoyte van Hoytema) & Coloristas',
    innovationLeap: 'Compressão ótica 2x com flares horizontais orgânicos e gradação ACEScct preservando alcance dinâmico de cinema',
    summary:
      'O cinema pensa através de enquadramento, profundidade de campo e temperatura cromática: uma única curva tonal transforma memória em mito.',
    editorialEssay: [
      'Do CinemaScope dos anos 1950 às grandes produções IMAX contemporâneas, o formato 2.39:1 expande o horizonte emocional humano.',
    ],
    impactStats: [
      { label: 'Proporção Scope', value: '2.39 : 1 Widescreen' },
      { label: 'Padrão de Cor', value: 'ACES 2.0 Pipeline' },
      { label: 'Cadência Clássica', value: '24 Quadros / seg' },
      { label: 'Ícones', value: 'Duna · Blade Runner' },
    ],
    importanceHighlights: [
      { title: 'Bokeh Oval & Flares', detail: 'Elementos cilíndricos de vidro comprimem a luz criando assinaturas visuais inconfundíveis.' },
      { title: 'Psicologia da Cor', detail: 'Teal & Orange, Sépia 35mm e Alto Contraste conduzem a emoção antes da fala.' },
      { title: 'Influência Web & Games', detail: 'Motion design, trailers e motores gráficos copiam diretamente lentes anamórficas.' },
    ],
    technicalSpecs: [
      { label: 'Aspect Ratio', value: '2.39:1 Scope Anamórfico' },
      { label: 'Ciência de Cor', value: 'ACEScct + Emulação Fotoquímica 35mm' },
      { label: 'Ótica', value: 'Cooke Anamorphic / Panavision C-Series' },
      { label: 'Legado', value: 'Base da direção de arte audiovisual' },
    ],
    palette: ['#EAEFF6', '#34597A', '#D4A338', '#1A1715'],
    imageSrc: '/images/generated/cinema-anamorphic-set.jpg',
    imageAlt: 'Set cinematográfico com lente anamórfica e luz de recorte dourada',
    galleryImages: DISCIPLINES[5].showcaseImages,
    awwwardsScore: { design: '9.8', usability: '9.4', creativity: '9.8', content: '9.8' },
    featured: true,
  },
  {
    slug: 'volume-led-producao-virtual',
    catalogCode: 'AN-20 / FILM',
    title: 'Engenharia Ótica & Volumes LED em Set',
    subtitle: 'Rastreamento de câmera em tempo real integrando lentes reais a cenários 3D vivos',
    discipline: 'filmes',
    era: 'Cinema em Tempo Real',
    yearLabel: '2019 — 2026',
    creatorOrMovement: 'Supervisores de VFX & Arquitetos de Palcos Virtuais',
    innovationLeap: 'Substituição da tela verde por muros de LED 270° que atualizam paralaxe e iluminam o rosto dos atores na lente',
    summary:
      'Quando o cenário virtual ilumina fisicamente o set real, pós-produção e filmagem acontecem juntas diante dos olhos do diretor.',
    editorialEssay: [
      'A precisão mecânica das cabeças de câmera sincroniza movimento físico com mundos inteiros renderizados a 60 quadros por segundo.',
    ],
    impactStats: [
      { label: 'Tecnologia', value: 'StageCraft LED 270°' },
      { label: 'Render Motor', value: 'Unreal Engine Real-Time' },
      { label: 'Benefício', value: 'Reflexos 100% Reais' },
      { label: 'Uso Famoso', value: 'Batman · Mandalorian' },
    ],
    importanceHighlights: [
      { title: 'Fim do Chroma Key Cego', detail: 'Atores contracenam com pôr do sol e paisagens visíveis, não paredes verdes vazias.' },
      { title: 'Frustum Tracking', detail: 'Sensores recalculam perspectiva da imagem ao fundo a cada milímetro da grua.' },
      { title: 'Ponte Games-Cinema', detail: 'Mesmas engines usadas em jogos agora geram fundos finais exibidos em telas IMAX.' },
    ],
    technicalSpecs: [
      { label: 'Infraestrutura', value: 'Painéis Micro-LED + Camera Tracking Mo-Sys' },
      { label: 'Motor', value: 'Unreal Engine / nDisplay Cluster' },
      { label: 'Ótica', value: 'Calibração de distorção de lente em tempo real' },
      { label: 'Ganho Criativo', value: 'Hora mágica (Golden Hour) preservada o dia todo' },
    ],
    palette: ['#F5EFE4', '#34597A', '#D94E28', '#1A1715'],
    imageSrc: '/images/curated/cinema-camera-1.jpg',
    imageAlt: 'Câmera cinematográfica de precisão em estúdio',
    galleryImages: DISCIPLINES[5].showcaseImages,
    awwwardsScore: { design: '9.6', usability: '9.3', creativity: '9.8', content: '9.6' },
  },
  {
    slug: 'profundidade-de-campo-cinema',
    catalogCode: 'AN-21 / FILM',
    title: 'Vidro Esculpido & Profundidade Emocional',
    subtitle: 'A arte das objetivas vintage, foco seletivo e desfoque óptico que isola a alma do personagem',
    discipline: 'filmes',
    era: 'Óptica Cinematográfica',
    yearLabel: '1939 — 2026',
    creatorOrMovement: 'Zeiss Super Speed, Leica Summilux & Mestres da Luz',
    innovationLeap: 'Controle cirúrgico de plano focal (T1.4) e revestimentos ópticos que moldam nitidez, pele e contraste orgânico',
    summary:
      'Escolher uma objetiva de 50mm ou 85mm muda não apenas o recorte da cena, mas o quanto o espectador sente intimidade ou distância psicológica.',
    editorialEssay: [
      'A curvatura de lentes antigas introduz imperfeições poéticas — queda de nitidez nas bordas e flares suaves — que sensores digitais frios buscam imitar.',
    ],
    impactStats: [
      { label: 'Abertura Máxima', value: 'f/0.95 — T1.4' },
      { label: 'Clássico Kubrick', value: 'Zeiss f/0.7 NASA' },
      { label: 'Efeito Visual', value: 'Bokeh Cinematográfico' },
      { label: 'Função', value: 'Isolamento Psicológico' },
    ],
    importanceHighlights: [
      { title: 'Caso Barry Lyndon', detail: 'Kubrick adaptou lentes de satélites lunares f/0.7 para filmar à luz real de velas em 1975.' },
      { title: 'Foco como Narrativa', detail: 'Puxar o foco (rack focus) move atenção entre dois rostos sem nenhum corte.' },
      { title: 'Herança UI/UX', detail: 'Desfoques glassmorphism e depth-of-field web nascem diretamente dessa óptica.' },
    ],
    technicalSpecs: [
      { label: 'Elemento Chave', value: 'Vidro ótico lanthanide + Íris de 11 lâminas' },
      { label: 'Distâncias Clássicas', value: '24mm (Épico) · 50mm (Humano) · 85mm (Íntimo)' },
      { label: 'Estética', value: 'Halation suave e roll-off natural de altas luzes' },
      { label: 'Destino', value: 'Cinema Autoral & Retrato Contemporâneo' },
    ],
    palette: ['#EAE6DF', '#34597A', '#8B5E3C', '#1A1715'],
    imageSrc: '/images/curated/cinema-lens-2.jpg',
    imageAlt: 'Objetivas e vidro óptico cinematográfico sob luz suave',
    galleryImages: DISCIPLINES[5].showcaseImages,
    awwwardsScore: { design: '9.5', usability: '9.2', creativity: '9.7', content: '9.5' },
  },
  {
    slug: 'sala-escura-projecao',
    catalogCode: 'AN-22 / FILM',
    title: 'A Sala Escura & Arquitetura de Projeção',
    subtitle: 'O ritual coletivo entre tela monumental, som imersivo IMAX/Dolby e suspensão do tempo',
    discipline: 'filmes',
    era: 'Experiência Teatral Cinematográfica',
    yearLabel: '1895 — 2026 · Irmãos Lumière ao IMAX',
    creatorOrMovement: 'Cinema 70mm, IMAX Laser & Dolby Atmos',
    innovationLeap: 'Projeção laser dual-4K de altíssimo contraste associada a dezenas de canais acústicos ao redor da plateia',
    summary:
      'Desde Paris em 1895, entrar em uma sala escura transforma centenas de desconhecidos em uma mesma plateia sonhando no mesmo compasso luminoso.',
    editorialEssay: [
      'A arquitetura da sala escura remove distrações externas para entregar uma imersão tátil de imagem gigante e som visceral impossível em telas pequenas.',
    ],
    impactStats: [
      { label: 'Marco Inicial', value: '1895 · Paris' },
      { label: 'Película IMAX', value: '15 Perfurações 70mm' },
      { label: 'Resolução Equiv.', value: '~18K Fotográfico' },
      { label: 'Canais Áudio', value: 'Até 128 Objetos Atmos' },
    ],
    importanceHighlights: [
      { title: 'O Ritual Imersivo', detail: 'Apagar as luzes do salão prepara atenção contínua raríssima na era digital.' },
      { title: 'IMAX 70mm & Laser', detail: 'Diretores como Nolan filmam em película gigante para escala humana monumental.' },
      { title: 'Catedral Secular', detail: 'Combina acústica de concerto sinfônico com projeção arquitetônica.' },
    ],
    technicalSpecs: [
      { label: 'Formato Ápice', value: 'IMAX 1.43:1 · 70mm Horizontal & Dual Laser' },
      { label: 'Acústica', value: 'Dolby Atmos / IMAX 12-Channel Uncompressed' },
      { label: 'Contraste Sala', value: 'Paredes fosco-escuras sem poluição luminosa' },
      { label: 'Papel Social', value: 'Catarse visual coletiva e patrimônio cultural' },
    ],
    palette: ['#1E222A', '#34597A', '#F5D08A', '#FAF6EE'],
    imageSrc: '/images/curated/cinema-screen-3.jpg',
    imageAlt: 'Interior arquitetônico de sala de cinema clássica pronta para projeção',
    galleryImages: DISCIPLINES[5].showcaseImages,
    awwwardsScore: { design: '9.6', usability: '9.4', creativity: '9.6', content: '9.7' },
  },

  // ===================== 07. SÉRIES =====================
  {
    slug: 'game-of-thrones-hbo',
    catalogCode: 'AN-23 / SER',
    title: 'Game of Thrones (HBO)',
    subtitle: 'A série que trouxe escala épica de cinema, figurino medieval real e recordes históricos à TV',
    discipline: 'series',
    era: 'Era de Ouro da Televisão Global',
    yearLabel: '2011 — 2019 · 8 Temporadas',
    creatorOrMovement: 'HBO · Baseado na obra de George R. R. Martin',
    innovationLeap: 'Produção simultânea em múltiplos países com cenografia física monumental, batalhas cinematográficas e abertura premiada em 3D',
    summary:
      'Game of Thrones provou que nenhuma história é grande demais para a televisão — reescrevendo orçamentos, expectativas de dramaturgia adulta e eventos semanais globais.',
    editorialEssay: [
      'A lendária abertura mecânica desenhada pela Elastic muda a cada episódio conforme os reinos visitados na trama — um ícone absoluto de Motion Design.',
    ],
    impactStats: [
      { label: 'Nota IMDb', value: '9.2 / 10' },
      { label: 'Prêmios Emmy', value: '59 Emmys (Recorde!)' },
      { label: 'Países Exibidos', value: '+207 Territórios' },
      { label: 'Episódios', value: '73 Episódios · HBO' },
    ],
    importanceHighlights: [
      { title: 'Recorde Absoluto no Emmy', detail: 'Série de ficção mais premiada da história do Primetime Emmy Awards (59 estatuetas).' },
      { title: 'Abertura Mecânica Ícone', detail: 'Mapa de Westeros em engrenagens relojoeiras virou referência máxima em Title Design.' },
      { title: 'Cinematografia de Bloco', detail: 'Episódios como Batalha dos Bastardos e A Longa Noite igualaram produções de US$ 150M.' },
    ],
    technicalSpecs: [
      { label: 'Emissora / Estúdio', value: 'HBO Entertainment' },
      { label: 'Trilha Sonora', value: 'Ramin Djawadi (“Light of the Seven” & Tema Principal)' },
      { label: 'Locações', value: 'Irlanda do Norte, Croácia (Dubrovnik), Islândia & Espanha' },
      { label: 'Legado', value: 'Inaugurou a era moderna dos blockbusters seriados de fantasia' },
    ],
    palette: ['#E9E5DC', '#334155', '#B58428', '#1A1715'],
    imageSrc: '/images/icons/series-got-hbo.jpg',
    imageAlt: 'Personagens principais de Game of Thrones no salão do Trono de Ferro',
    galleryImages: DISCIPLINES[6].showcaseImages,
    awwwardsScore: { design: '9.8', usability: '9.5', creativity: '9.8', content: '9.9' },
    featured: true,
  },
  {
    slug: 'breaking-bad-amc',
    catalogCode: 'AN-24 / SER',
    title: 'Breaking Bad (AMC)',
    subtitle: 'Cirurgia visual em amarelo deserto: onde câmera, cor das roupas e química contam cada decisão moral',
    discipline: 'series',
    era: 'Prestige TV Americana',
    yearLabel: '2008 — 2013 · 5 Temporadas',
    creatorOrMovement: 'Vince Gilligan & Sony Pictures / AMC',
    innovationLeap: 'Teoria de cores rigorosa no figurino, ângulos POV impossíveis (câmeras em pá, aspirador e forno) e arco narrativo fechado sem gordura',
    summary:
      'A transformação lenta e inevitável de Walter White é amplamente reconhecida como uma das construções psicológicas mais precisas já filmadas para televisão.',
    editorialEssay: [
      'Cada cor em Breaking Bad codifica o estado interno do personagem — do bege inofensivo inicial ao negro absoluto de Heisenberg e o rosa luto da segunda temporada.',
    ],
    impactStats: [
      { label: 'Nota IMDb', value: '9.5 / 10 (Nº 1 Drama)' },
      { label: 'Ozymandias (Ep.)', value: '10.0 / 10 IMDb' },
      { label: 'Prêmios Emmy', value: '16 Emmys + 2 Globos' },
      { label: 'Episódios', value: '62 Episódios · AMC' },
    ],
    importanceHighlights: [
      { title: 'Psicologia Cromática', detail: 'Roupas e cenários trocam de cor em sincronia com culpa, poder e decadência.' },
      { title: 'Câmera Inventiva', detail: 'Enquadramentos baixos no deserto do Novo México transformam o subúrbio em faroeste moderno.' },
      { title: 'Episódio Perfeito', detail: '“Ozymandias” (5x14) mantém nota histórica 10.0/10 no IMDb há mais de uma década.' },
    ],
    technicalSpecs: [
      { label: 'Criador', value: 'Vince Gilligan (2008 — 2013)' },
      { label: 'Elenco Principal', value: 'Bryan Cranston & Aaron Paul' },
      { label: 'Fotografia', value: 'Michael Slovis · Película 35mm em Albuquerque' },
      { label: 'Extensões', value: 'El Camino & a aclamada série Better Call Saul' },
    ],
    palette: ['#F5ECD2', '#5F6E3D', '#CA8A04', '#1A1715'],
    imageSrc: '/images/icons/series-breaking.jpg',
    imageAlt: 'Walter White e Jesse Pinkman no deserto em Breaking Bad',
    galleryImages: DISCIPLINES[6].showcaseImages,
    awwwardsScore: { design: '9.9', usability: '9.5', creativity: '9.9', content: '10.0' },
  },
  {
    slug: 'stranger-things-netflix',
    catalogCode: 'AN-25 / SER',
    title: 'Stranger Things (Netflix)',
    subtitle: 'Sintetizadores analógicos, tipologia inspirada em Stephen King e horror sobrenatural oitentista',
    discipline: 'series',
    era: 'Era do Streaming & Neo-Retro',
    yearLabel: '2016 — 2026 · Netflix',
    creatorOrMovement: 'Irmãos Duffer, Kyle Dixon & Michael Stein (S U R V I V E)',
    innovationLeap: 'Uniu atmosfera nostálgica de película anos 80 com criaturas práticas + VFX e tipografia Benguiat animada icônica',
    summary:
      'Ambientada em Hawkins, Indiana, a série converteu cultura pop, ficção científica e amizade juvenil em fenômeno de streaming com estética visual imediatamente reconhecível.',
    editorialEssay: [
      'A sequência de títulos com letras ITC Benguiat em neon vermelho deslizando ao som de arpejos Prophet-6 reativou o sintetizador analógico na cultura jovem global.',
    ],
    impactStats: [
      { label: 'Nota IMDb', value: '8.7 / 10' },
      { label: 'Audiência Temp. 4', value: '1,35 Bi Horas (28d)' },
      { label: 'Prêmios', value: '12 Emmys + SAG Award' },
      { label: 'Marca Visual', value: 'ITC Benguiat & Synth' },
    ],
    importanceHighlights: [
      { title: 'Renascimento do Synth', detail: 'Popularizou arpejos analógicos anos 80 e reviveu clássicos musicais no topo das paradas.' },
      { title: 'Direção de Arte Tátil', detail: 'Bicicletas, walkie-talkies e luzes de Natal viram interface de comunicação interdimensional.' },
      { title: 'Title Sequence', detail: 'Abertura tipográfica simples criada pelo estúdio Imaginary Forces com peso emocional imediato.' },
    ],
    technicalSpecs: [
      { label: 'Tipografia Marca', value: 'ITC Benguiat · Vermelho Neon sobre Fundo Negro' },
      { label: 'Trilha Original', value: 'S U R V I V E (Roland Juno / Moog / Prophet)' },
      { label: 'Criaturas', value: 'Efeitos práticos combinados a simulação digital' },
      { label: 'Fenômeno', value: 'Uma das séries em língua inglesa mais vistas da história da Netflix' },
    ],
    palette: ['#F2E8EC', '#B91C1C', '#1E3A8A', '#1A1715'],
    imageSrc: '/images/icons/series-stranger.jpg',
    imageAlt: 'Cena atmosférica noturna dos personagens de Stranger Things',
    galleryImages: DISCIPLINES[6].showcaseImages,
    awwwardsScore: { design: '9.7', usability: '9.4', creativity: '9.8', content: '9.6' },
  },
  {
    slug: 'the-walking-dead-amc',
    catalogCode: 'AN-26 / SER',
    title: 'The Walking Dead (AMC)',
    subtitle: 'Drama humano, maquiagem prática cinematográfica de Greg Nicotero e narrativa pós-apocalíptica',
    discipline: 'series',
    era: 'Era Moderna da TV a Cabo',
    yearLabel: '2010 — 2022 · 11 Temporadas',
    creatorOrMovement: 'Robert Kirkman (HQs), Frank Darabont & Greg Nicotero',
    innovationLeap: 'Elevou próteses práticas em silicone, som de decomposição e drama psicológico de longo fôlego ao recorde absoluto da TV por assinatura americana',
    summary:
      'Inspirada nas HQs de Robert Kirkman, The Walking Dead usou o colapso da civilização como espelho moral para investigar família, liderança e sobrevivência humana.',
    editorialEssay: [
      'A recusa em depender só de monstros em CGI — apostando em centenas de figurantes com próteses esculpidas à mão — deu textura física brutal e realismo às cenas.',
    ],
    impactStats: [
      { label: 'Nota IMDb', value: '8.1 / 10' },
      { label: 'Pico Audiência EUA', value: '17,3 Milhões (Ao Vivo)' },
      { label: 'Prêmios Emmy', value: '2 Emmys de Maquiagem' },
      { label: 'Duração', value: '177 Episódios · 11 Temp.' },
    ],
    importanceHighlights: [
      { title: 'Escola Greg Nicotero', detail: 'Revolucionou maquiagem protética televisiva com esculturas anatômicas detalhadas em câmera.' },
      { title: 'Fotografia 16mm', detail: 'Temporadas clássicas filmadas em película Super 16mm para preservar grão cru e calor sulista.' },
      { title: 'Recorde Histórico', detail: 'Temporada 5 registrou a maior audiência de uma série dramática na história da TV paga dos EUA.' },
    ],
    technicalSpecs: [
      { label: 'Origem', value: 'Image Comics (Robert Kirkman & Charlie Adlard)' },
      { label: 'Efeitos Práticos', value: 'KNB EFX Group (Maquiagem Protética & Animatrônicos)' },
      { label: 'Música Tema', value: 'Bear McCreary (Cordas tensas em ostinato)' },
      { label: 'Universo Expandido', value: 'Diversos spin-offs e antologias em múltiplas décadas' },
    ],
    palette: ['#EAE6DF', '#5F6E3D', '#78350F', '#1A1715'],
    imageSrc: '/images/icons/series-twd.jpg',
    imageAlt: 'Rick Grimes e sobreviventes de The Walking Dead',
    galleryImages: DISCIPLINES[6].showcaseImages,
    awwwardsScore: { design: '9.5', usability: '9.3', creativity: '9.6', content: '9.7' },
  },

  // ===================== 08. LIVROS =====================
  {
    slug: 'a-guerra-dos-tronos-livro',
    catalogCode: 'AN-27 / LIV',
    title: 'A Guerra dos Tronos (George R. R. Martin)',
    subtitle: 'Narrativa multifocal por POV e worldbuilding geopolítico que redefiniu a fantasia literária',
    discipline: 'livros',
    era: 'Fantasia Épica Contemporânea',
    yearLabel: '1996 · Bantam Spectra',
    creatorOrMovement: 'George R. R. Martin · Ilustrações de Marc Simonetti',
    innovationLeap: 'Abandona o maniqueísmo clássico dividindo o romance em dezenas de capítulos subjetivos por ponto de vista (POV)',
    summary:
      'Publicado em 1996, o livro inaugural de As Crônicas de Gelo e Fogo reinventou a fantasia medieval com realismo histórico inspirado na Guerra das Rosas e consequências implacáveis.',
    editorialEssay: [
      'A edição ilustrada oficial de Marc Simonetti eternizou o Trono de Ferro exatamente como descrito nos livros: uma torre assimétrica monumental de mil espadas forjadas pelo fogo de Balerion.',
    ],
    impactStats: [
      { label: 'Vendas da Saga', value: '+90 Milhões Livros' },
      { label: 'Nota Goodreads', value: '4.45 / 5.0' },
      { label: 'Prêmios', value: 'Locus Award · 1997' },
      { label: 'Traduções', value: '+47 Idiomas' },
    ],
    importanceHighlights: [
      { title: 'Estrutura por POV', detail: 'Cada capítulo é filtrado exclusivamente pela percepção, falhas e vieses de um personagem.' },
      { title: 'Arte de Marc Simonetti', detail: 'Aprovada pessoalmente por George Martin como a representação visual mais fiel do Trono.' },
      { title: 'Virada Literária', detail: 'Trouxe intriga econômica, logística de guerra e mortalidade imprevisível ao gênero épico.' },
    ],
    technicalSpecs: [
      { label: 'Publicação Original', value: 'Agosto de 1996 · Vol. 1 de Gelo e Fogo' },
      { label: 'Capa & Interior Aqui', value: 'Capa clássica + Ilustração Trono de Ferro (Simonetti)' },
      { label: 'Extensão', value: '694 páginas na edição original' },
      { label: 'Adaptação', value: 'Origem da série recordista Game of Thrones (HBO)' },
    ],
    palette: ['#F8F1E7', '#243447', '#B58428', '#1A1715'],
    imageSrc: '/images/icons/book-got-illus.jpg',
    imageAlt: 'Ilustração monumental do Trono de Ferro por Marc Simonetti para A Guerra dos Tronos',
    galleryImages: DISCIPLINES[7].showcaseImages,
    awwwardsScore: { design: '9.8', usability: '9.3', creativity: '9.9', content: '9.9' },
    featured: true,
  },
  {
    slug: '1984-george-orwell',
    catalogCode: 'AN-28 / LIV',
    title: '1984 (George Orwell)',
    subtitle: 'Engenharia linguística, vigilância total e o vocabulário distópico mais citado do mundo moderno',
    discipline: 'livros',
    era: 'Distopia & Ficção Política',
    yearLabel: '1949 · Secker & Warburg',
    creatorOrMovement: 'George Orwell · Edições Ilustradas Contemporâneas',
    innovationLeap: 'Mostra como reduzir deliberadamente o léxico (Novilíngua) limita o próprio pensamento crítico e apaga a memória histórica',
    summary:
      'Escrito em 1948 na isolada ilha de Jura, 1984 cunhou conceitos que usamos diariamente — Grande Irmão, Duplipensar, Crimideia e Polícia do Pensamento.',
    editorialEssay: [
      'Mais do que prever telas bidirecionais vigiando cidadãos, Orwell criou um tratado sobre como a manipulação da língua distorce a verdade objetiva.',
    ],
    impactStats: [
      { label: 'Vendas Globais', value: '+30 Milhões' },
      { label: 'Nota Goodreads', value: '4.19 / 5.0' },
      { label: 'Top 100 Modern Lib.', value: '13º Melhor do Séc. XX' },
      { label: 'Ano', value: 'Junho de 1949' },
    ],
    importanceHighlights: [
      { title: 'Poder da Linguagem', detail: 'Inaugurou o conceito de Novilíngua e o termo “Orwelliano” nos dicionários mundiais.' },
      { title: 'Teletelas 1949', detail: 'Antecipou câmeras em rede, manipulação algorítmica de notícias e vigilância doméstica.' },
      { title: 'Iconografia Editorial', detail: 'De capas minimalistas da Penguin a edições ilustradas sombrias, é ícone absoluto de design gráfico.' },
    ],
    technicalSpecs: [
      { label: 'Autor', value: 'George Orwell (Eric Arthur Blair)' },
      { label: 'Estrutura', value: 'Romance + Apêndice técnico “Princípios da Novilíngua”' },
      { label: 'Conceitos-Chave', value: 'Big Brother, Ministério da Verdade, Quarto 101' },
      { label: 'Relevância Atual', value: 'Recorde recorrente em debates sobre privacidade e IA' },
    ],
    palette: ['#F4E7E4', '#8F2D2D', '#27272A', '#1A1715'],
    imageSrc: '/images/icons/book-1984-illus.jpg',
    imageAlt: 'Ilustração editorial distópica de 1984 de George Orwell',
    galleryImages: DISCIPLINES[7].showcaseImages,
    awwwardsScore: { design: '9.7', usability: '9.4', creativity: '9.9', content: '10.0' },
  },
  {
    slug: 'hamlet-william-shakespeare',
    catalogCode: 'AN-29 / LIV',
    title: 'Hamlet (William Shakespeare)',
    subtitle: 'A invenção do solilóquio interior moderno e sua imortalização na pintura Pré-Rafaelita',
    discipline: 'livros',
    era: 'Renascimento Elisabetano',
    yearLabel: 'c. 1600 — 1603 · Globe Theatre',
    creatorOrMovement: 'William Shakespeare · Pintura “Ofélia” de Sir John Everett Millais',
    innovationLeap: 'Introduziu a introspecção psicológica moderna (“Ser ou não ser”) onde o conflito acontece dentro da consciência do protagonista',
    summary:
      'A mais extensa e influente tragédia de Shakespeare inspirou séculos de teatro, cinema, psicanálise e quadros imortais como a icônica Ofélia de Millais (1851).',
    editorialEssay: [
      'A cena de Ofélia entre flores flutuando no riacho — descrita apenas em falas de texto por Shakespeare — ganhou corpo absoluto na pintura hiperdetalhada de John Everett Millais na Tate Britain.',
    ],
    impactStats: [
      { label: 'Mais de 4 Séculos', value: '1603 — 2026' },
      { label: 'Adaptações Cinema', value: '+75 Longas' },
      { label: 'Nota Obra', value: 'Cânone Mundial' },
      { label: 'Tela Famosa', value: 'Ofélia (Tate Britain)' },
    ],
    importanceHighlights: [
      { title: 'Nascimento da Psicologia', detail: 'Harold Bloom aponta Hamlet como o marco em que personagens passam a ouvir a si mesmos mudarem.' },
      { title: 'Diálogo com a Pintura', detail: 'Ofélia de Millais tornou-se uma das telas inglesas mais amadas da história da arte.' },
      { title: 'Cultura Global', detail: 'De Lawrence Olivier a O Rei Leão, sua estrutura dramática continua viva.' },
    ],
    technicalSpecs: [
      { label: 'Formato Original', value: 'Tragédia em 5 Atos (First Folio 1623 / Q2 1604)' },
      { label: 'Ilustração Interna', value: '“Ophelia” por John Everett Millais (1851–1852)' },
      { label: 'Verso & Prosa', value: 'Pentâmetro jâmbico branco alternado com prosa ágil' },
      { label: 'Museu da Pintura', value: 'Tate Britain, Londres' },
    ],
    palette: ['#F3EDE2', '#3B2848', '#2F6B55', '#1A1715'],
    imageSrc: '/images/icons/book-hamlet-illus.jpg',
    imageAlt: 'Pintura Ofélia de John Everett Millais inspirada em Hamlet de Shakespeare',
    galleryImages: DISCIPLINES[7].showcaseImages,
    awwwardsScore: { design: '9.8', usability: '9.2', creativity: '10.0', content: '10.0' },
  },
  {
    slug: 'dom-quixote-cervantes',
    catalogCode: 'AN-30 / LIV',
    title: 'Dom Quixote (Miguel de Cervantes)',
    subtitle: 'O primeiro romance moderno da história e as imortais gravuras de Gustave Doré',
    discipline: 'livros',
    era: 'Século de Ouro Espanhol',
    yearLabel: '1605 & 1615 · Madrid',
    creatorOrMovement: 'Miguel de Cervantes · Gravuras de Gustave Doré (1863)',
    innovationLeap: 'Inaugurou a metalinguagem e o romance polifônico — personagens lendo a própria história e confundindo literatura com realidade',
    summary:
      'Ao colocar um fidalgo delirante contra moinhos gigantes e um Sancho Pança pragmático, Cervantes fundou o romance europeu — visualizado para sempre pelas centenas de gravuras de Gustave Doré.',
    editorialEssay: [
      'Na segunda parte (1615), Dom Quixote e Sancho descobrem que já são famosos por causa da primeira parte publicada dez anos antes — pioneirismo absoluto da meta-ficção.',
    ],
    impactStats: [
      { label: 'Exemplares Est.', value: '+500 Milhões' },
      { label: 'Eleição Nobel 2002', value: 'Nº 1 da História' },
      { label: 'Gravuras Doré', value: '377 Ilustrações' },
      { label: 'Idiomas', value: '+140 Línguas' },
    ],
    importanceHighlights: [
      { title: 'Livro Mais Importante', detail: 'Eleito por 100 escritores mundiais (Prêmio Nobel / Oslo 2002) a maior obra de ficção já escrita.' },
      { title: 'Arte de Gustave Doré', detail: 'Publicada em 1863, a parceria texto-gravura criou a imagem definitiva dos moinhos.' },
      { title: 'Meta-Ficção em 1615', detail: 'Antecipou Borges, cinema pós-moderno e jogos que conversam com quem os cria.' },
    ],
    technicalSpecs: [
      { label: 'Publicação', value: 'Parte I (1605) · Parte II (1615)' },
      { label: 'Ilustrador Histórico', value: 'Gustave Doré & gravador Héliodore Pisan (1863)' },
      { label: 'Recurso Literário', value: 'Manuscrito encontrado, paródia e diálogo dialético' },
      { label: 'Ranking', value: 'Obra de ficção mais vendida da história mundial' },
    ],
    palette: ['#F6F0E4', '#7A5423', '#5A524B', '#1A1715'],
    imageSrc: '/images/icons/book-quixote-illus.jpg',
    imageAlt: 'Gravura clássica de Gustave Doré mostrando Dom Quixote contra os moinhos',
    galleryImages: DISCIPLINES[7].showcaseImages,
    awwwardsScore: { design: '9.8', usability: '9.3', creativity: '10.0', content: '10.0' },
  },

  // ===================== 09. ARTE GENERATIVA =====================
  {
    slug: 'atratores-estranhos-webgl',
    catalogCode: 'AN-31 / GEN',
    title: 'Instalação Luminosa com Ondas Cáusticas',
    subtitle: 'Museus sinestésicos em arquitetura clara onde água, vidro e shaders desenham ondas vivas',
    discipline: 'arte-generativa',
    era: 'Arte Imersiva Contemporânea',
    yearLabel: '2016 — 2026',
    creatorOrMovement: 'teamLab, Olafur Eliasson & Museus Digitais',
    innovationLeap: 'Simulação em GPU de refração de luz sobre arquitetura branca respondendo em tempo real à presença de visitantes',
    summary:
      'Inspirada pela transparência da aquarela e pela física ótica, a instalação luminosa transforma paredes e pisos de galerias em ondas cáusticas dinâmicas.',
    editorialEssay: [
      'Caminhar entre ondas projetadas sem fronteiras físicas faz o visitante sentir-se dentro de uma pincelada que nunca seca.',
    ],
    impactStats: [
      { label: 'Museu Ícone', value: 'teamLab Planets (+2.4M/ano)' },
      { label: 'Engine Visual', value: 'GLSL Caustics + Raymarching' },
      { label: 'Taxa de Quadros', value: '120 FPS Sincronizados' },
      { label: 'Interatividade', value: 'Sensores LiDAR Multi-pessoa' },
    ],
    importanceHighlights: [
      { title: 'Espaço como Tela', detail: 'Teto, parede e chão fundem-se em uma mesma pintura volumétrica viva.' },
      { title: 'Recorde de Visitação', detail: 'Instalações imersivas de arte digital figuram entre os museus mais visitados do planeta.' },
      { title: 'Poesia em Aquarela', detail: 'Estética luminosa clara e pastel substitui a frieza técnica por serenidade emocional.' },
    ],
    technicalSpecs: [
      { label: 'Matemática', value: 'Equações de Onda + Caustics Refraction' },
      { label: 'Hardware', value: 'Projetores Laser 4K + Sensores de Profundidade' },
      { label: 'Pós-Web', value: 'Inspiração direta para backgrounds shaders fluidos' },
      { label: 'Presença', value: 'Tóquio, Paris, Xangai & Miami' },
    ],
    palette: ['#E6F4F4', '#1D7A82', '#D94E28', '#1A1715'],
    imageSrc: '/images/generated/generative-prism-room.jpg',
    imageAlt: 'Instalação luminosa imersiva com ondas cáusticas sobre arquitetura clara',
    galleryImages: DISCIPLINES[8].showcaseImages,
    awwwardsScore: { design: '9.9', usability: '9.6', creativity: '10.0', content: '9.8' },
    featured: true,
  },
  {
    slug: 'projecoes-arquitetonicas-responsivas',
    catalogCode: 'AN-32 / GEN',
    title: 'Projeções Arquitetônicas Responsivas ao Movimento',
    subtitle: 'Quando sensores espaciais transformam passos e gestos humanos em pinceladas luminosas vivas',
    discipline: 'arte-generativa',
    era: 'Arquitetura Interativa & Video Mapping',
    yearLabel: '2008 — 2026',
    creatorOrMovement: 'Refik Anadol, Rafael Lozano-Hemmer & Creative Coders',
    innovationLeap: 'Calibração de video mapping 3D com rastreamento infravermelho tornando fachadas e salões sensíveis ao corpo humano',
    summary:
      'Nas projeções responsivas, a arquitetura ganha sistema nervoso: cada pessoa que cruza o salão altera instantaneamente cores, ritmo e fluxo da obra.',
    editorialEssay: [
      'A arte deixa de ser um objeto concluído e fechado para virar uma conversa contínua entre o software autoral e o movimento coletivo do público.',
    ],
    impactStats: [
      { label: 'Latência Resposta', value: '< 12 Milissegundos' },
      { label: 'Obra Marco', value: 'Unsupervised (MoMA 2022)' },
      { label: 'Técnica', value: '3D Projection Mapping' },
      { label: 'Público', value: 'Ativo / Co-autor' },
    ],
    importanceHighlights: [
      { title: 'Arquitetura Viva', detail: 'Concreto, colunas e fachadas históricas tornam-se organismos móveis de cor.' },
      { title: 'Captura Corporal', detail: 'Câmeras de profundidade traduzem gestos de braço e deslocamento em energia sonora e visual.' },
      { title: 'Acervo MoMA', detail: 'Esculturas de dados responsivas ingressaram permanentemente nos principais museus de arte.' },
    ],
    technicalSpecs: [
      { label: 'Sensores', value: 'Infrared Depth Cameras + OSC / WebSockets' },
      { label: 'Softwares Comuns', value: 'TouchDesigner, Notch, Three.js & GLSL' },
      { label: 'Saída', value: 'Projeção calibrada por homografia 3D' },
      { label: 'Função Estética', value: 'Sinestesia física em escala arquitetônica' },
    ],
    palette: ['#E9F4FA', '#1D7A82', '#3B82F6', '#1A1715'],
    imageSrc: '/images/curated/generative-light-1.jpg',
    imageAlt: 'Projeção luminosa colorida respondendo ao espaço arquitetônico',
    galleryImages: DISCIPLINES[8].showcaseImages,
    awwwardsScore: { design: '9.8', usability: '9.5', creativity: '9.9', content: '9.7' },
  },
  {
    slug: 'campos-particulas-luz-pura',
    catalogCode: 'AN-33 / GEN',
    title: 'Campos de Partículas & Escultura Espacial de Luz',
    subtitle: 'Milhões de pontos governados por atratores caóticos, matemática pura e código criativo',
    discipline: 'arte-generativa',
    era: 'Código Criativo & GPGPU',
    yearLabel: '1965 — 2026 · Vera Molnár aos Shaders GPU',
    creatorOrMovement: 'Vera Molnár, Casey Reas (Processing) & Shaders WebGL',
    innovationLeap: 'Computação paralela na placa de vídeo simulando milhões de partículas interagindo com campos magnéticos e ruído Curl sem perda de FPS',
    summary:
      'Em vez de desenhar manualmente milhões de pontos, o artista escreve as equações de atração e repulsão — e deixa um ecossistema de luz florescer na tela.',
    editorialEssay: [
      'Desde os plotters históricos de Vera Molnár até os web canvases atuais, escrever regras matemáticas provou ser uma forma pura de desenho e poesia.',
    ],
    impactStats: [
      { label: 'Simulação GPU', value: '+2 Milhões Partículas' },
      { label: 'Pioneirismo', value: 'Vera Molnár (1968)' },
      { label: 'Ecossistema', value: 'Three.js / WebGPU' },
      { label: 'Determinismo', value: 'Sementes Algorítmicas' },
    ],
    importanceHighlights: [
      { title: 'Herança de Vera Molnár', detail: 'Primeira artista a criar sistemas generativos sistemáticos nos anos 1960, combinando ordem e caos.' },
      { title: 'Atratores Estranhos', detail: 'Equações de Lorenz e Halvorsen criam nuvens tridimensionais hipnóticas em tempo real.' },
      { title: 'Base da Web Moderna', detail: 'Sites Awwwards Site of the Day usam campos de partículas para atmosferas táteis.' },
    ],
    technicalSpecs: [
      { label: 'Matemática', value: 'Atratores de Lorenz + Curl Noise Vector Fields' },
      { label: 'Execução', value: 'GPGPU Framebuffer Ping-Pong / WebGL2' },
      { label: 'Ferramentas', value: 'Processing, p5.js, GLSL & Three.js' },
      { label: 'Destino', value: 'Museus Digitais, Áudio-Reativo & Web Criativa' },
    ],
    palette: ['#EAEAF8', '#1D7A82', '#EC4899', '#1A1715'],
    imageSrc: '/images/curated/generative-light-2.jpg',
    imageAlt: 'Escultura abstrata com milhares de filamentos e partículas luminosas',
    galleryImages: DISCIPLINES[8].showcaseImages,
    awwwardsScore: { design: '9.9', usability: '9.6', creativity: '10.0', content: '9.8' },
  },
];

export const INNOVATION_ERAS: InnovationEra[] = [
  {
    id: 'era-pintura',
    period: '1415 — 1650',
    title: 'Pintura · Perspectiva & Chiaroscuro',
    disciplineBridge: '01 · Quadros Artísticos',
    breakthrough: 'Brunelleschi, Van Gogh, Vermeer e mestres da aquarela codificam profundidade 3D no plano usando pontos de fuga e luz dramática.',
    impact: 'Inaugura a projeção matemática e a teoria da luz que hoje sustentam toda a fotografia e os shaders digitais.',
    coordinates: '43.7696° N · Florença',
  },
  {
    id: 'era-livros',
    period: '1450 — 1996',
    title: 'Livros · Tipos Móveis & Mundos Literários',
    disciplineBridge: '02 · Livros & Tipografia',
    breakthrough: 'De Dom Quixote (1605) e Hamlet a 1984 (1949) e A Guerra dos Tronos, cada época reinventou narrativa, linguagem e edição ilustrada.',
    impact: 'Inventou a primeira tecnologia portátil de memória coletiva, grid editorial e ficção polifônica.',
    coordinates: '51.5074° N · Londres / Madrid',
  },
  {
    id: 'era-musica',
    period: '1685 — 1982',
    title: 'Música · Polifonia, Piano & Síntese',
    disciplineBridge: '03 · Música & Arte Sonora',
    breakthrough: 'Da arquitetura contrapontística de Bach e Mozart ao piano romântico e sintetizadores modulares.',
    impact: 'Transformou o som em escultura no tempo — culminando no áudio espacial 360° e síntese em tempo real no navegador.',
    coordinates: '48.2082° N · Viena / Londres',
  },
  {
    id: 'era-filmes',
    period: '1895 — 2026',
    title: 'Filmes · Celuloide, Anamórfico & LED',
    disciplineBridge: '04 · Cinema & Fotografia',
    breakthrough: 'Dos 24 quadros por segundo às lentes Scope 2.39:1, color grading ACES e palcos virtuais com rastreamento de câmera.',
    impact: 'Ensinou o mundo a narrar através de corte, profundidade de campo e cor — moldando até interfaces digitais.',
    coordinates: '34.0522° N · Paris / Hollywood',
  },
  {
    id: 'era-animes',
    period: '1958 — 2026',
    title: 'Animes · Tezuka, DBZ & Chihiro',
    disciplineBridge: '05 · Animes & Mangá',
    breakthrough: 'Osamu Tezuka cria a gramática do mangá; Dragon Ball Z populariza o shonen global e A Viagem de Chihiro conquista o Oscar.',
    impact: 'Provou que ritmo assimétrico (12 fps), Ekonte detalhado e fundos em guache superam o fotorrealismo em emoção.',
    coordinates: '35.6762° N · Tóquio / Mitaka',
  },
  {
    id: 'era-games',
    period: '1972 — 2026',
    title: 'Video Games · Do Pac-Man ao GTA V',
    disciplineBridge: '06 · Video Games',
    breakthrough: 'De Pong e Pac-Man aos mundos abertos contemplativos de The Legend of Zelda e à simulação viva de Grand Theft Auto V.',
    impact: 'Uniu arquitetura, música adaptativa e jogabilidade na primeira forma de arte em que o público habita a obra.',
    coordinates: '35.0116° N · Kyoto / Los Santos',
  },
  {
    id: 'era-3d',
    period: '1978 — 2026',
    title: 'Modelagem 3D · Blender, Catmull-Clark & WebGL',
    disciplineBridge: '07 · Modelagem 3D & Escultura',
    breakthrough: 'Subdivisão orgânica de malhas, Blender Open Source e globos terrestres interativos em tempo real no navegador.',
    impact: 'Libertou a escultura do mármore e do peso físico, levando vidro, esculturas e planetas 3D para qualquer tela.',
    coordinates: '52.3676° N · Amsterdã / WebGL',
  },
  {
    id: 'era-series',
    period: '1999 — 2026',
    title: 'Séries · Worldbuilding & Title Design',
    disciplineBridge: '08 · Séries & Dramaturgia',
    breakthrough: 'Game of Thrones (59 Emmys), Breaking Bad, Stranger Things e The Walking Dead elevam a TV ao nível de épicos literários.',
    impact: 'Consolidou cenografias icônicas, aberturas de motion design premiadas e narrativa serial de longo fôlego.',
    coordinates: '54.5973° N · Belfast / Albuquerque',
  },
  {
    id: 'era-generativa',
    period: '1965 — 2026',
    title: 'Arte Generativa · Código & Sinestesia',
    disciplineBridge: '09 · Arte Generativa & Instalações',
    breakthrough: 'Ondas cáusticas, projeções arquitetônicas responsivas e campos de partículas simulados em tempo real por shaders GPU.',
    impact: 'O artista passa a desenhar as leis de um universo vivo que responde em tempo real ao gesto e à presença.',
    coordinates: '00.0000° · Espaço Digital Global',
  },
];

export function getDisciplineById(id: DisciplineId): DisciplineMeta {
  return DISCIPLINES.find((d) => d.id === id) ?? DISCIPLINES[0];
}

export function getArtworkBySlug(slug: string): ArtworkEntry | undefined {
  return ARTWORKS.find((a) => a.slug === slug);
}
