/* =========================================================================
   CONTEÚDO DO SITE — é aqui que você edita tudo (projetos, textos, links).
   Cada texto tem versão em português (pt) e inglês (en).
   Veja o README.md para o passo a passo.
   ========================================================================= */

window.SITE = {
  name: "Rafael Diniz",
  handle: "Rafael_motion",
  // Contatos — deixe "" para esconder um item.
  contact: {
    email: "",               // ex.: "contato@rafaelmotion.com"
    whatsapp: "",            // só números com DDI, ex.: "5511999999999"
    instagram: "https://www.instagram.com/rafael_motion/",
    behance: "https://www.behance.net/rafadiniz110e3",
    linkedin: ""
  },
  // Showreel da home. type: "youtube" | "drive" | "vimeo" | "file". Deixe id "" para esconder.
  showreel: { type: "youtube", id: "", aspect: "16/9" },
  // Marcas/clientes exibidos em texto (sem logos). Revise antes de publicar.
  clients: ["AdMiner", "Heineken", "Vértegra", "Criaflow", "PrinkNut", "Agenda MF", "Cv Lab", "TalkBlue", "Igeológico", "ITWorks"]
};

/* -------------------------------------------------------------------------
   PROJETOS
   - slug: endereço do case (project.html?p=slug)
   - featured: true = aparece grande em "Cases em destaque"
   - category: "motion" | "branding" | "series" | "shorts"
   - langs: idiomas do vídeo ("pt", "en")
   - video: vídeo principal. type "drive" (id do arquivo no Drive),
            "youtube" (id do vídeo), "vimeo" (id) ou "file" (caminho local .mp4)
   - cover: (opcional) imagem local de capa. Sem cover, usa a miniatura do YouTube/Drive.
   - preview: (opcional) loop curto .mp4 que toca ao passar o mouse no card
   - case: detalhes do case (desafio, números, etapas, o que eu fiz, vídeos extras, processo)
   - case.process: imagens (.webp/.jpg) e loops (.mp4) dos bastidores.
     NUNCA coloque aqui material de referência de terceiros.
   ------------------------------------------------------------------------- */

const t = (pt, en) => ({ pt, en });

window.PROJECTS = [
  /* ============================= ADMINER ============================= */
  {
    slug: "adminer",
    featured: true,
    category: "motion",
    year: 2025,
    client: "AdMiner",
    langs: ["pt"],
    title: t("AdMiner", "AdMiner"),
    summary: t(
      "Motion publicitário para a AdMiner: do esboço das telas à animação final, nos formatos horizontal e vertical.",
      "An ad for AdMiner: from screen sketches to the final animation, in horizontal and vertical formats."
    ),
    video: { type: "drive", id: "1TjYygaSaQQOBxFEZcSX8nqKfE36BovPI", aspect: "16/9" },
    cover: "assets/projects/adminer/frame-03.webp",
    preview: "assets/projects/adminer/loop-02.mp4",
    case: {
      challenge: t(
        "Mostrar o que a plataforma faz de um jeito rápido e claro, seguindo o brandbook da AdMiner, e entregar a peça pronta para telão e para o feed.",
        "Show what the platform does quickly and clearly, following AdMiner's brandbook, and deliver the piece ready for big screens and the feed."
      ),
      stats: [
        { value: "2", label: t("formatos (16:9 e 9:16)", "formats (16:9 & 9:16)") },
        { value: "3", label: t("versões renderizadas", "rendered versions") }
      ],
      steps: [
        { title: t("Briefing e marca", "Brief & brand"), text: t("Estudo do briefing, do brandbook, das cores e da tipografia da marca.", "Studying the brief, brandbook, colours and typography.") },
        { title: t("Esboço das telas", "Screen sketches"), text: t("Rascunho de cada cena antes de abrir o After Effects.", "Sketching every scene before opening After Effects.") },
        { title: t("Design das telas", "Screen design"), text: t("Montagem das telas com a interface da plataforma.", "Building the screens with the platform's interface.") },
        { title: t("Animação", "Animation"), text: t("Animação das telas, textos e transições.", "Animating screens, type and transitions.") },
        { title: t("Versões", "Versions"), text: t("Adaptação para o vertical e ajustes até a versão final.", "Vertical adaptation and refinements up to the final cut.") }
      ],
      role: [
        t("Esboço e roteiro visual", "Sketching & visual script"),
        t("Design das telas", "Screen design"),
        t("Motion design e animação", "Motion design & animation"),
        t("Adaptação para o vertical", "Vertical adaptation")
      ],
      extraVideos: [
        { label: t("Versão vertical", "Vertical version"), type: "drive", id: "1Hu3H64sSAg17HA3Hdtz2kF77J4-cNpMC", aspect: "9/16" }
      ],
      process: [
        { src: "assets/projects/adminer/esboco.webp", caption: t("Esboço das telas, antes de animar", "Screen sketches, before animating") },
        { src: "assets/projects/adminer/loop-01.mp4", caption: t("Trecho da animação", "Animation excerpt") },
        { src: "assets/projects/adminer/loop-02.mp4", caption: t("Trecho da animação", "Animation excerpt") },
        { src: "assets/projects/adminer/frame-01.webp", caption: t("Frame da versão final", "Final cut frame") },
        { src: "assets/projects/adminer/frame-02.webp", caption: t("Frame da versão final", "Final cut frame") },
        { src: "assets/projects/adminer/frame-03.webp", caption: t("Frame da versão final", "Final cut frame") },
        { src: "assets/projects/adminer/loop-03.mp4", caption: t("Animação do ícone da marca", "Brand icon animation") }
      ]
    }
  },

  /* ======================= PRINCESAS DE PIJAMA ======================= */
  {
    slug: "princesas-de-pijama",
    featured: true,
    category: "series",
    year: "2025–26",
    client: "Princesas de Pijama",
    langs: ["pt"],
    title: t("Princesas de Pijama", "Princesas de Pijama"),
    summary: t(
      "Série de 11 videoclipes animados para o público infantil, com identidade visual consistente episódio a episódio.",
      "A series of 11 animated music videos for kids, keeping a consistent look episode after episode."
    ),
    video: { type: "drive", id: "1zNIsuu70fWSRoPRvpdQm4pqIi9vtJJyu", aspect: "16/9" },
    cover: "assets/projects/princesas-de-pijama/cenario-salao.webp",
    case: {
      challenge: t(
        "Produzir uma série contínua de clipes musicais, cada um com tema próprio, mantendo a mesma linguagem visual e um ritmo de entrega constante.",
        "Produce an ongoing series of music videos, each with its own theme, while keeping the same visual language and a steady delivery pace."
      ),
      stats: [
        { value: "11", label: t("clipes animados", "animated music videos") },
        { value: "38", label: t("versões entregues", "versions delivered") },
        { value: "17", label: t("meses de produção contínua", "months of ongoing production") }
      ],
      steps: [
        { title: t("Música e tema", "Song & theme"), text: t("Leitura da música e do tema de cada episódio.", "Reading each episode's song and theme.") },
        { title: t("Cenários", "Backgrounds"), text: t("Criação dos cenários de cada clipe dentro da linguagem da série.", "Creating each video's backgrounds within the series' look.") },
        { title: t("Animação", "Animation"), text: t("Animação sincronizada à música no After Effects.", "Animation synced to the music in After Effects.") },
        { title: t("Revisões", "Revisions"), text: t("Ajustes por episódio até a versão aprovada.", "Per-episode adjustments up to the approved cut.") },
        { title: t("Entrega", "Delivery"), text: t("Exportação final para publicação.", "Final export for publishing.") }
      ],
      role: [
        t("Motion design e animação", "Motion design & animation"),
        t("Criação de cenários", "Background creation"),
        t("Sincronização com a música", "Music sync"),
        t("Finalização e entrega", "Finishing & delivery")
      ],
      extraVideos: [
        { label: t("Vai Ser do Hype", "Vai Ser do Hype"), type: "drive", id: "1J_gPgyv0JZiZvaqFVVyQNeosbcji2Xhb", aspect: "16/9" },
        { label: t("Toda Menina Tem", "Toda Menina Tem"), type: "drive", id: "1BOSlwc5vRQh8Yfp1u6VbzYeAuLwoJKN6", aspect: "16/9" },
        { label: t("Olha Pra Dentro de Você", "Olha Pra Dentro de Você"), type: "drive", id: "138HXifAShCdAXzUtMqAqdcwJa6phLdW6", aspect: "16/9" },
        { label: t("Castelo Perfeito", "Castelo Perfeito"), type: "drive", id: "1n5zNkZi4h2Jja93JnLZBBm8Pwmx5cXlJ", aspect: "16/9" },
        { label: t("Somos Diferentes", "Somos Diferentes"), type: "drive", id: "1ghT93Fa8NzMxTp2bsuuC_gu1Fz5GR44X", aspect: "16/9" },
        { label: t("Tela em Branco", "Tela em Branco"), type: "drive", id: "1P2t_FvnHKBrQhGTDlle8eOF6mc3_dj7Y", aspect: "16/9" },
        { label: t("Wi-Fi (Tema Isa)", "Wi-Fi (Tema Isa)"), type: "drive", id: "1ET93-WUnUsLBkFPnDJHv1g4pChArlir2", aspect: "16/9" },
        { label: t("Eu Sou a Val", "Eu Sou a Val"), type: "drive", id: "1QY84aX7fAilXMQkFd303JEIQ4bnr463Y", aspect: "16/9" },
        { label: t("O Dia Está Só Começando", "O Dia Está Só Começando"), type: "drive", id: "1MvqqIxLVQgxT892ohbQ4QcjEmTHR3l2m", aspect: "16/9" },
        { label: t("Festa do Pijama", "Festa do Pijama"), type: "drive", id: "1p55olyhS48rXLHxySt3cbTgSUrzBJR7Y", aspect: "16/9" }
      ],
      // Seleção inicial — curadoria final a fazer
      process: [
        { src: "assets/projects/princesas-de-pijama/cenario-salao.webp", caption: t("Cenário: salão à noite", "Background: hall at night") },
        { src: "assets/projects/princesas-de-pijama/cenario-castelo.webp", caption: t("Cenário: castelo", "Background: castle") },
        { src: "assets/projects/princesas-de-pijama/cenario-sala.webp", caption: t("Cenário: sala", "Background: living room") },
        { src: "assets/projects/princesas-de-pijama/cenario-colina.webp", caption: t("Cenário: colina", "Background: hill") },
        { src: "assets/projects/princesas-de-pijama/cena-10.webp", caption: t("Cena 10", "Scene 10") },
        { src: "assets/projects/princesas-de-pijama/tela-12.webp", caption: t("Tela 12", "Screen 12") }
      ]
    }
  },

  /* ============================ VÉRTEGRA ============================ */
  {
    slug: "vertegra",
    featured: true,
    category: "branding",
    year: 2025,
    client: "Vértegra",
    langs: ["pt"],
    title: t("Vértegra — Motion Branding", "Vértegra — Motion Branding"),
    summary: t(
      "A marca ganhando movimento: motion branding entregue nos formatos horizontal e vertical.",
      "The brand set in motion: motion branding delivered in horizontal and vertical formats."
    ),
    video: { type: "drive", id: "1RZ_HwEuxZGepcpflFGTjtOSd-bUkFBs9", aspect: "16/9" },
    preview: "assets/projects/vertegra/loop-01.mp4",
    case: {
      challenge: t(
        "Traduzir a identidade da Vértegra em movimento, criando uma assinatura animada que funcione em telas horizontais e no feed vertical.",
        "Translate Vértegra's identity into motion, creating an animated signature that works on horizontal screens and in the vertical feed."
      ),
      stats: [
        { value: "2", label: t("formatos (16:9 e 9:16)", "formats (16:9 & 9:16)") }
      ],
      steps: [
        { title: t("Identidade", "Identity"), text: t("Estudo da marca: formas, cores e personalidade.", "Brand study: shapes, colours and personality.") },
        { title: t("Princípios de movimento", "Motion principles"), text: t("Definição de como a marca se move.", "Defining how the brand moves.") },
        { title: t("Animação", "Animation"), text: t("Animação da assinatura e dos elementos da marca.", "Animating the signature and brand elements.") },
        { title: t("Adaptação", "Adaptation"), text: t("Versões horizontal e vertical.", "Horizontal and vertical versions.") }
      ],
      role: [
        t("Motion branding", "Motion branding"),
        t("Animação de logo e elementos", "Logo & element animation"),
        t("Adaptação de formatos", "Format adaptation")
      ],
      extraVideos: [
        { label: t("Bastidores: o projeto aberto no After Effects", "Behind the scenes: the project in After Effects"), type: "file", id: "assets/projects/vertegra/after-effects.mp4", aspect: "16/9", cover: "assets/projects/vertegra/after-effects.webp" },
        { label: t("Versão vertical", "Vertical version"), type: "drive", id: "1I9MJJWeLhhQB598o1xLljTf1_CIo03Ko", aspect: "9/16" }
      ],
      process: [
        { src: "assets/projects/vertegra/loop-01.mp4", caption: t("Animação do logotipo", "Logo animation") },
        { src: "assets/projects/vertegra/loop-02.mp4", caption: t("Elementos da marca em movimento", "Brand elements in motion") },
        { src: "assets/projects/vertegra/loop-03.mp4", caption: t("Elementos da marca em movimento", "Brand elements in motion") }
      ]
    }
  },

  /* ============================ CRIAFLOW ============================ */
  {
    slug: "criaflow",
    featured: true,
    category: "motion",
    year: 2024,
    client: "Criaflow",
    langs: ["pt", "en"],
    title: t("Criaflow", "Criaflow"),
    summary: t(
      "Vídeo publicitário entregue em português e adaptado para o inglês.",
      "An ad delivered in Portuguese and adapted to English."
    ),
    video: { type: "youtube", id: "4hB6oEJXEg0", aspect: "16/9" },
    preview: "assets/projects/criaflow/loop-02.mp4",
    case: {
      challenge: t(
        "Apresentar a Criaflow de forma clara e envolvente e, depois, adaptar a peça para o mercado internacional.",
        "Present Criaflow clearly and engagingly, then adapt the piece for the international market."
      ),
      stats: [
        { value: "2", label: t("idiomas", "languages") }
      ],
      steps: [
        { title: t("Roteiro", "Script"), text: t("Organização da mensagem em cenas.", "Breaking the message into scenes.") },
        { title: t("Esboço", "Sketch"), text: t("Rascunho das cenas antes de animar.", "Sketching the scenes before animating.") },
        { title: t("Telas", "Styleframes"), text: t("Design das telas-chave.", "Key screen design.") },
        { title: t("Animação", "Animation"), text: t("Animação das telas e transições.", "Animating screens and transitions.") },
        { title: t("Versão em inglês", "English version"), text: t("Adaptação de textos e timing para o inglês.", "Adapting copy and timing to English.") }
      ],
      role: [
        t("Esboço e design das telas", "Sketching & screen design"),
        t("Motion design e animação", "Motion design & animation"),
        t("Adaptação para o inglês", "English adaptation")
      ],
      extraVideos: [
        { label: t("Versão em inglês", "English version"), type: "drive", id: "1qWVPqBKcicex9dvWrtabpGSyCKeX_mud", aspect: "16/9" }
      ],
      process: [
        { src: "assets/projects/criaflow/esboco.webp", caption: t("Esboço das cenas", "Scene sketches") },
        { src: "assets/projects/criaflow/loop-02.mp4", caption: t("Trecho da animação", "Animation excerpt") },
        { src: "assets/projects/criaflow/tela-01.webp", caption: t("Tela do motion", "Motion screen") },
        { src: "assets/projects/criaflow/loop-01.mp4", caption: t("Transição", "Transition") }
      ]
    }
  },

  /* ============================ AGENDA MF ============================ */
  {
    slug: "agenda-mf", category: "motion", year: 2025, client: "Agenda MF", langs: ["pt"],
    title: t("Agenda MF", "Agenda MF"),
    summary: t("Motion de apresentação nos formatos horizontal e vertical.", "Explainer in horizontal and vertical formats."),
    video: { type: "drive", id: "14UyDYZK3zJ_FpdUw139NTaa0E0YURJ9g", aspect: "16/9" },
    preview: "assets/projects/agenda-mf/loop-01.mp4",
    case: {
      extraVideos: [ { label: t("Versão vertical", "Vertical version"), type: "drive", id: "1OCjMftFIf3zCBqtojHdcI0EVf8z85JHT", aspect: "9/16" } ],
      process: [
        { src: "assets/projects/agenda-mf/previa-cena-1.mp4", caption: t("Prévia da cena 1, enviada para aprovação", "Scene 1 preview, sent for approval") },
        { src: "assets/projects/agenda-mf/previa-cena-4.mp4", caption: t("Prévia da cena 4", "Scene 4 preview") },
        { src: "assets/projects/agenda-mf/cena-2.webp", caption: t("Frame da cena 2", "Scene 2 frame") },
        { src: "assets/projects/agenda-mf/cena-3.webp", caption: t("Frame da cena 3", "Scene 3 frame") },
        { src: "assets/projects/agenda-mf/loop-01.mp4", caption: t("Trecho da versão final", "Final cut excerpt") }
      ]
    }
  },

  /* ========================== PRINKNUT SITE ========================== */
  {
    slug: "prinknut-site", category: "motion", year: 2026, client: "PrinkNut", langs: ["pt"],
    title: t("PrinkNut — Site", "PrinkNut — Website"),
    summary: t("Motion vertical apresentando o site da PrinkNut.", "Vertical motion piece presenting PrinkNut's website."),
    // Versão otimizada hospedada no próprio site. No Drive: 1Zfnnb23P3XzNtY580qQwfeHrqioMew1t
    video: { type: "file", id: "assets/projects/prinknut-site/video.mp4", aspect: "9/16" },
    cover: "assets/projects/prinknut-site/video.webp",
    case: {
      process: [
        { src: "assets/projects/prinknut-site/esboco.webp", caption: t("Esboço das cenas", "Scene sketches") }
      ]
    }
  },

  /* ======================= OUTROS PROJETOS (MOTION) ======================= */
  {
    slug: "heineken", category: "motion", year: 2025, client: "Heineken", langs: ["pt"],
    title: t("Heineken", "Heineken"),
    summary: t(
      "Peça de motion em 4K refinada ao longo de 13 versões, com pacote próprio de transições.",
      "A 4K motion piece refined over 13 versions, with a custom transitions pack."
    ),
    video: { type: "drive", id: "1gvwHdM2JTQ9megW0b164KpuWtd9S6YY2", aspect: "16/9" },
    case: {
      challenge: t(
        "Transformar uma base de vídeo em uma peça com acabamento de marca global — ritmo, transições e tipografia à altura da Heineken, entregue em 4K.",
        "Turn a raw video base into a piece with global-brand polish — pacing, transitions and typography worthy of Heineken, delivered in 4K."
      ),
      stats: [
        { value: "13", label: t("versões até a final", "versions to final") },
        { value: "4K", label: t("entrega final", "final delivery") },
        { value: "2", label: t("pacotes de transições", "transition packs") }
      ],
      steps: [
        { title: t("Base", "Base"), text: t("Análise do material de base e definição do ritmo da peça.", "Review of the base footage and definition of the piece's rhythm.") },
        { title: t("Transições", "Transitions"), text: t("Criação de um pacote de transições próprio para dar unidade visual ao vídeo.", "A custom transitions pack to give the video visual unity.") },
        { title: t("Animação", "Animation"), text: t("Motion design, tipografia animada e montagem no After Effects.", "Motion design, kinetic typography and assembly in After Effects.") },
        { title: t("Refinamento", "Refinement"), text: t("Rodadas de revisão com o cliente até a v13 aprovada.", "Review rounds with the client up to the approved v13.") },
        { title: t("Entrega", "Delivery"), text: t("Finalização e exportação em 4K.", "Finishing and 4K export.") }
      ],
      role: [
        t("Motion design e animação", "Motion design & animation"),
        t("Criação das transições", "Transition design"),
        t("Montagem e finalização", "Editing & finishing"),
        t("Gestão das revisões com o cliente", "Managing client revisions")
      ],
      extraVideos: [
        { label: t("Pacote de transições", "Transitions pack"), type: "drive", id: "1S0jKuVcmDtRshrPQLdrcB9d97oRMkEyP", aspect: "16/9" },
        { label: t("Antes: base para o vídeo", "Before: base footage"), type: "drive", id: "1Iuopbm9tWiA32t0U4PcWNu0enUmpfj0j", aspect: "16/9" },
        { label: t("Primeira versão (v1)", "First version (v1)"), type: "drive", id: "1tX6h7jYqs7DU7L2eAKJ3GpV-k-6LXN9D", aspect: "16/9" }
      ]
    }
  },
  {
    slug: "escalando-com-digital", category: "motion", year: 2024, client: "Escalando com Digital", langs: ["pt"],
    title: t("Escalando com Digital", "Escalando com Digital"),
    summary: t("Motion de apresentação, do esboço às telas animadas.", "Presentation motion, from sketch to animated screens."),
    video: { type: "drive", id: "1HkFZyQsOetvH5JqKEiBHoUHB_PS3Lj_p", aspect: "16/9" },
    cover: "assets/projects/escalando-com-digital/tela-04.webp",
    case: {
      process: [
        { src: "assets/projects/escalando-com-digital/esboco.webp", caption: t("Storyboard: telas e narração", "Storyboard: screens and voice-over") },
        { src: "assets/projects/escalando-com-digital/tela-01.webp", caption: t("Tela do motion", "Motion screen") },
        { src: "assets/projects/escalando-com-digital/tela-04.webp", caption: t("Tela do motion", "Motion screen") },
        { src: "assets/projects/escalando-com-digital/tela-05.webp", caption: t("Tela do motion", "Motion screen") },
        { src: "assets/projects/escalando-com-digital/tela-08.webp", caption: t("Tela do motion", "Motion screen") }
      ]
    }
  },
  {
    slug: "mdass", category: "motion", year: 2024, client: "MDASS", langs: ["pt"],
    title: t("MDASS", "MDASS"),
    summary: t("Duas peças de motion para a MDASS.", "Two motion pieces for MDASS."),
    video: { type: "drive", id: "1jheeYcVFVr8TLlUMHhVZxffpITkGqIE3", aspect: "16/9" },
    case: {
      process: [
        { src: "assets/projects/mdass/roteiro.webp", caption: t("Roteiro com locução e direcionamento visual", "Script with voice-over and visual direction") }
      ]
    }
  },
  {
    slug: "prinknut", category: "motion", year: 2026, client: "PrinkNut", langs: ["pt"],
    title: t("PrinkNut", "PrinkNut"),
    summary: t("Motion de marca e de produtos para a PrinkNut.", "Brand and product motion for PrinkNut."),
    video: { type: "drive", id: "11ZxuoroT_hPefIAXuw8-SGTYjtGWuVlA", aspect: "16/9" },
    case: { extraVideos: [ { label: t("Motion de produtos", "Product motion"), type: "drive", id: "1OY6fOi_y3PNmbocVJuTOzzS1afqHGNqc", aspect: "16/9" } ] }
  },
  {
    slug: "igeologico", category: "motion", year: 2026, client: "Igeológico", langs: ["pt"],
    title: t("Igeológico", "Igeológico"),
    summary: t("Motion institucional para a Igeológico.", "Institutional motion for Igeológico."),
    video: { type: "drive", id: "1jsP9z_YAFZFIjyRqaex-om0h3Q4hp25J", aspect: "16/9" }
  },
  {
    slug: "cv-lab", category: "motion", year: "2025–26", client: "Cv Lab", langs: ["pt"],
    title: t("Cv Lab", "Cv Lab"),
    summary: t("Dois motions para a Cv Lab, com versões com e sem trilha.", "Two motion pieces for Cv Lab, with and without music."),
    video: { type: "drive", id: "14qz2dU_MabMap-vc9Of9Bc2eBTvEMEWd", aspect: "16/9" },
    case: { extraVideos: [ { label: t("Cv Lab 02", "Cv Lab 02"), type: "drive", id: "1IrYtI0gq9DYszErnTDdERAwyYbQZ-UZ_", aspect: "16/9" } ] }
  },
  {
    slug: "itworks-we-work", category: "motion", year: 2025, client: "ITWorks", langs: ["pt"],
    title: t("ITWorks — We Work", "ITWorks — We Work"),
    summary: t("Série mensal de motions para a ITWorks.", "Monthly motion series for ITWorks."),
    video: { type: "drive", id: "1aYyJxwfNvUUlUoqjiX3xvp7SkMw7Rz-U", aspect: "16/9" }
  },
  {
    slug: "remote-editors-club", category: "motion", year: "", client: "Remote Editors Club", langs: ["en"],
    title: t("Remote Editors Club", "Remote Editors Club"),
    summary: t("Motion em inglês para o Remote Editors Club.", "English-language motion for Remote Editors Club."),
    video: { type: "youtube", id: "CM7MaCaQKDA", aspect: "16/9" }
  },
  {
    slug: "talkblue", category: "motion", year: 2023, client: "TalkBlue", langs: ["pt"],
    title: t("TalkBlue", "TalkBlue"),
    summary: t("Motion de produto em versões horizontal e vertical.", "Product motion in horizontal and vertical versions."),
    video: { type: "drive", id: "19e9gvlaUthHGBBGDsazgldF6iQZTc-jc", aspect: "16/9" },
    case: { extraVideos: [ { label: t("Versão vertical", "Vertical version"), type: "drive", id: "188xh2kFOenNlZnHsNm-yov5YRY0Df3rd", aspect: "9/16" } ] }
  },
  {
    slug: "juridico-5", category: "motion", year: 2024, client: "Departamento Jurídico 5.0", langs: ["pt"],
    title: t("Departamento Jurídico 5.0", "Departamento Jurídico 5.0"),
    summary: t("Motion de lançamento de livro.", "Book launch motion."),
    video: { type: "drive", id: "1_Ps1hzlKtaaiZkyjWcCjmeXaTUeNMV7a", aspect: "16/9" }
  },

  /* ============================ SHORT-FORM ============================ */
  {
    slug: "chadscott-flower-shop", category: "shorts", year: "", client: "ChadScott", langs: ["en"],
    title: t("ChadScott — Flower Shop", "ChadScott — Flower Shop"),
    summary: t("Short-form em inglês para redes sociais.", "English short-form for social media."),
    video: { type: "youtube", id: "MoHquwvpLlI", aspect: "9/16" }
  },
  {
    slug: "offshore", category: "shorts", year: "", client: "Offshore", langs: ["pt"],
    title: t("Short-form — Offshore", "Short-form — Offshore"),
    summary: t("Vídeo curto com motion para redes sociais.", "Short video with motion for social media."),
    video: { type: "youtube", id: "1QCBsceSinI", aspect: "9/16" }
  }
];

/* -------------------------------------------------------------------------
   ESTUDOS — vídeos curtos de estudo e melhoria de técnica.
   Arquivos em assets/studies/. A capa é o .webp com o mesmo nome.
   ------------------------------------------------------------------------- */
window.STUDIES = [
  { file: "assets/studies/colors.mp4", aspect: "16/9", title: t("Colors", "Colors"), tag: t("Cor e ritmo", "Colour & rhythm") },
  { file: "assets/studies/cubo-espacial.mp4", aspect: "16/9", title: t("Cubo espacial", "Space cube"), tag: t("3D", "3D") },
  { file: "assets/studies/cafeteria.mp4", aspect: "9/16", title: t("Cafeteria", "Coffee shop"), tag: t("Ilustração animada", "Animated illustration") },
  { file: "assets/studies/delay-de-objetos.mp4", aspect: "16/9", title: t("Delay de objetos", "Object delay"), tag: t("Expressões", "Expressions") },
  { file: "assets/studies/esferas-alinhadas.mp4", aspect: "16/9", title: t("Esferas alinhadas", "Aligned spheres"), tag: t("Luz e cor", "Light & colour") },
  { file: "assets/studies/atomo.mp4", aspect: "9/16", title: t("Átomo", "Atom"), tag: t("Luz", "Light") },
  { file: "assets/studies/camera-3d.mp4", aspect: "1/1", title: t("Câmera 3D", "3D camera"), tag: t("Câmera", "Camera") },
  { file: "assets/studies/tunel.mp4", aspect: "16/9", title: t("Túnel", "Tunnel"), tag: t("Perspectiva", "Perspective") },
  { file: "assets/studies/sombra-projetada.mp4", aspect: "16/9", title: t("Sombra projetada", "Cast shadow"), tag: t("Luz e sombra", "Light & shadow") },
  { file: "assets/studies/espiral-3d.mp4", aspect: "16/9", title: t("Espiral 3D", "3D spiral"), tag: t("3D", "3D") },
  { file: "assets/studies/corrente.mp4", aspect: "16/9", title: t("Corrente", "Chain"), tag: t("3D", "3D") },
  { file: "assets/studies/cubo-magico.mp4", aspect: "16/9", title: t("Cubo mágico", "Magic cube"), tag: t("Brilho", "Glow") },
  { file: "assets/studies/logo-r.mp4", aspect: "9/16", title: t("Logo R", "Logo R"), tag: t("Logo", "Logo") },
  { file: "assets/studies/quadrados-no-espaco.mp4", aspect: "16/9", title: t("Quadrados no espaço", "Squares in space"), tag: t("3D", "3D") },
  { file: "assets/studies/transicoes.mp4", aspect: "16/9", title: t("Transições", "Transitions"), tag: t("Transições", "Transitions") },
  { file: "assets/studies/basic-shapes.mp4", aspect: "16/9", title: t("Formas básicas", "Basic shapes"), tag: t("Formas", "Shapes") },
  { file: "assets/studies/aranha.mp4", aspect: "16/9", title: t("Aranha", "Spider"), tag: t("Personagem", "Character") }
];

/* -------------------------------------------------------------------------
   VÍDEO COM IA — trabalhos feitos com IA. Por enquanto vazio.
   Mesmo formato dos projetos acima (slug, title, summary, video...).
   ------------------------------------------------------------------------- */
window.AI_PROJECTS = [];
