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
  clients: ["Heineken", "Mackenzie", "BMG", "Unimed", "Criaflow", "Vértegra", "Cv Lab", "PrinkNut", "AdMiner", "TalkBlue", "Bits", "B&P"]
};

/* -------------------------------------------------------------------------
   PROJETOS
   - slug: endereço do case (ex.: /work/heineken)
   - featured: true = aparece grande em "Destaques" e ganha página de case completa
   - category: "motion" | "branding" | "series" | "shorts" | "anim"
   - langs: idiomas do vídeo ("pt", "en")
   - video: vídeo principal. type "drive" (id do arquivo no Drive),
            "youtube" (id do vídeo), "vimeo" (id) ou "file" (caminho local .mp4)
   - cover: (opcional) imagem local de capa, ex.: "assets/projects/heineken/cover.webp"
            sem cover, o site usa a miniatura do YouTube/Drive automaticamente
   - preview: (opcional) loop curto .mp4 que toca ao passar o mouse no card
   - case: detalhes do case (desafio, etapas, responsabilidades, números, processo)
   ------------------------------------------------------------------------- */

const t = (pt, en) => ({ pt, en });

window.PROJECTS = [
  /* ============================ HEINEKEN ============================ */
  {
    slug: "heineken",
    featured: true,
    category: "motion",
    year: 2025,
    client: "Heineken",
    langs: ["pt"],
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
      // Bastidores em vídeo, direto do seu Drive
      extraVideos: [
        { label: t("Pacote de transições", "Transitions pack"), type: "drive", id: "1S0jKuVcmDtRshrPQLdrcB9d97oRMkEyP", aspect: "16/9" },
        { label: t("Antes: base para o vídeo", "Before: base footage"), type: "drive", id: "1Iuopbm9tWiA32t0U4PcWNu0enUmpfj0j", aspect: "16/9" },
        { label: t("Primeira versão (v1)", "First version (v1)"), type: "drive", id: "1tX6h7jYqs7DU7L2eAKJ3GpV-k-6LXN9D", aspect: "16/9" }
      ],
      // Imagens do processo (prints do After, styleframes, referências).
      // Coloque os arquivos em assets/projects/heineken/ e liste aqui:
      process: [
        // { src: "assets/projects/heineken/after-01.webp", caption: t("Timeline no After Effects", "After Effects timeline") }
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
        { title: t("Linguagem visual", "Visual language"), text: t("Sistema visual reaproveitável para manter a série coesa.", "A reusable visual system to keep the series cohesive.") },
        { title: t("Animação", "Animation"), text: t("Animação sincronizada à música no After Effects.", "Animation synced to the music in After Effects.") },
        { title: t("Revisões", "Revisions"), text: t("Ajustes por episódio até a versão aprovada.", "Per-episode adjustments up to the approved cut.") },
        { title: t("Entrega", "Delivery"), text: t("Exportação final para publicação.", "Final export for publishing.") }
      ],
      role: [
        t("Motion design e animação", "Motion design & animation"),
        t("Sincronização com a música", "Music sync"),
        t("Manutenção da identidade da série", "Keeping the series' identity"),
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
      process: []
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
        { label: t("Versão vertical", "Vertical version"), type: "drive", id: "1I9MJJWeLhhQB598o1xLljTf1_CIo03Ko", aspect: "9/16" }
      ],
      process: []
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
      "Motion de apresentação de produto, entregue em português e adaptado para o inglês.",
      "A product explainer, delivered in Portuguese and adapted to English."
    ),
    video: { type: "youtube", id: "4hB6oEJXEg0", aspect: "16/9" },
    case: {
      challenge: t(
        "Explicar o produto de forma clara e envolvente e, depois, adaptar a peça para o mercado internacional.",
        "Explain the product clearly and engagingly, then adapt the piece for the international market."
      ),
      stats: [
        { value: "2", label: t("idiomas", "languages") }
      ],
      steps: [
        { title: t("Roteiro", "Script"), text: t("Organização da mensagem em cenas.", "Breaking the message into scenes.") },
        { title: t("Telas", "Styleframes"), text: t("Design das telas-chave.", "Key screen design.") },
        { title: t("Animação", "Animation"), text: t("Animação das telas e transições.", "Animating screens and transitions.") },
        { title: t("Versão em inglês", "English version"), text: t("Adaptação de textos e timing para o inglês.", "Adapting copy and timing to English.") }
      ],
      role: [
        t("Motion design e animação", "Motion design & animation"),
        t("Adaptação para o inglês", "English adaptation"),
        t("Finalização", "Finishing")
      ],
      extraVideos: [
        { label: t("Versão em inglês", "English version"), type: "drive", id: "1qWVPqBKcicex9dvWrtabpGSyCKeX_mud", aspect: "16/9" }
      ],
      process: []
    }
  },

  /* ============================== BITS ============================== */
  {
    slug: "bits",
    featured: true,
    category: "motion",
    year: "2023–24",
    client: "Bits",
    langs: ["pt"],
    title: t("Bits", "Bits"),
    summary: t(
      "Do styleframe ao vídeo final: uma parceria com várias peças, de PV a premiação e UX.",
      "From styleframe to final cut: an ongoing partnership with several pieces, from product video to awards and UX."
    ),
    video: { type: "drive", id: "1ZmNq70diHPsI7FBcjKLmeqhsL8TFUmav", aspect: "16/9" },
    case: {
      challenge: t(
        "Criar uma linguagem de motion para a Bits e mantê-la em peças diferentes ao longo da parceria.",
        "Build a motion language for Bits and keep it consistent across different pieces throughout the partnership."
      ),
      stats: [
        { value: "4+", label: t("peças entregues", "pieces delivered") },
        { value: "11", label: t("meses de parceria", "months of partnership") }
      ],
      steps: [
        { title: t("Telas", "Styleframes"), text: t("Design das telas do motion antes de animar.", "Designing the motion's screens before animating.") },
        { title: t("Animação", "Animation"), text: t("Animação do vídeo de produto.", "Animating the product video.") },
        { title: t("Alterações", "Changes"), text: t("Rodada de ajustes a partir do feedback.", "A round of changes from feedback.") },
        { title: t("Novas peças", "New pieces"), text: t("Premiação, Bits e UX Doc seguindo a mesma linguagem.", "Awards, Bits and UX Doc following the same language.") }
      ],
      role: [
        t("Design das telas", "Screen design"),
        t("Motion design e animação", "Motion design & animation"),
        t("Ajustes e revisões", "Revisions")
      ],
      extraVideos: [
        { label: t("Telas do motion (styleframes)", "Motion screens (styleframes)"), type: "drive", id: "1V8kxbi0BOaLp_uXnyBN62g3M5hV5i_oI", aspect: "16/9" },
        { label: t("Premiação", "Awards"), type: "drive", id: "1yVjuovjJruYbZz4yxoK1lwqBOX9bDF6I", aspect: "16/9" },
        { label: t("Motion Bits (2024)", "Motion Bits (2024)"), type: "drive", id: "1VzPHAbebb7ruJF5juTKdLfyVJe1me5Jv", aspect: "16/9" },
        { label: t("Motion UX Doc", "Motion UX Doc"), type: "drive", id: "1RUj58J0xc7wNYpczIWwDrL-fnF4VmKfR", aspect: "16/9" }
      ],
      process: []
    }
  },

  /* ======================= OUTROS PROJETOS (MOTION) ======================= */
  {
    slug: "mackenzie", category: "motion", year: 2025, client: "Mackenzie", langs: ["pt"],
    title: t("Mackenzie", "Mackenzie"),
    summary: t("Peça de motion para o Mackenzie.", "Motion piece for Mackenzie."),
    video: { type: "drive", id: "1U2_5T45WBBoCLvurfG86F3f9BK1RnhQd", aspect: "16/9" }
  },
  {
    slug: "bmg", category: "motion", year: 2025, client: "BMG", langs: ["pt"],
    title: t("BMG", "BMG"),
    summary: t("Peça de motion para o BMG.", "Motion piece for BMG."),
    video: { type: "drive", id: "1MtmQz4QsYQ5LHQAfQ5TLInP_Iv7d8sxR", aspect: "16/9" }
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
    slug: "adminer", category: "motion", year: 2025, client: "AdMiner", langs: ["pt"],
    title: t("AdMiner", "AdMiner"),
    summary: t("Motion de produto nos formatos horizontal e vertical.", "Product motion in horizontal and vertical formats."),
    video: { type: "drive", id: "1TjYygaSaQQOBxFEZcSX8nqKfE36BovPI", aspect: "16/9" },
    case: { extraVideos: [ { label: t("Versão vertical", "Vertical version"), type: "drive", id: "1Hu3H64sSAg17HA3Hdtz2kF77J4-cNpMC", aspect: "9/16" } ] }
  },
  {
    slug: "agenda-mf", category: "motion", year: 2025, client: "Agenda MF", langs: ["pt"],
    title: t("Agenda MF", "Agenda MF"),
    summary: t("Motion de apresentação nos formatos horizontal e vertical.", "Explainer in horizontal and vertical formats."),
    video: { type: "drive", id: "14UyDYZK3zJ_FpdUw139NTaa0E0YURJ9g", aspect: "16/9" },
    case: { extraVideos: [ { label: t("Versão vertical", "Vertical version"), type: "drive", id: "1OCjMftFIf3zCBqtojHdcI0EVf8z85JHT", aspect: "9/16" } ] }
  },
  {
    slug: "bp-institucional", category: "motion", year: 2025, client: "B&P", langs: ["pt"],
    title: t("B&P Institucional", "B&P Corporate"),
    summary: t("Vídeo institucional animado no After Effects.", "Corporate video animated in After Effects."),
    video: { type: "drive", id: "1jZCBOt1k-LLs596CiLeQhyFamej6mfFN", aspect: "16/9" }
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
  {
    slug: "mdass", category: "motion", year: 2024, client: "MDASS", langs: ["pt"],
    title: t("MDASS", "MDASS"),
    summary: t("Duas peças de motion para a MDASS.", "Two motion pieces for MDASS."),
    video: { type: "drive", id: "1jheeYcVFVr8TLlUMHhVZxffpITkGqIE3", aspect: "16/9" }
  },
  {
    slug: "escalando-com-digital", category: "motion", year: 2024, client: "Escalando com Digital", langs: ["pt"],
    title: t("Escalando com Digital", "Escalando com Digital"),
    summary: t("Motion para o projeto Escalando com Digital.", "Motion for Escalando com Digital."),
    video: { type: "drive", id: "1HkFZyQsOetvH5JqKEiBHoUHB_PS3Lj_p", aspect: "16/9" }
  },
  {
    slug: "muita-saude", category: "motion", year: 2023, client: "Muita Saúde", langs: ["pt"],
    title: t("Muita Saúde", "Muita Saúde"),
    summary: t("Motion para a Muita Saúde.", "Motion for Muita Saúde."),
    video: { type: "drive", id: "13p7t5qVtQd_p34MtefUggGxUY_Su-8Kg", aspect: "16/9" }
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
  },

  /* ============================ ANIMAÇÕES ============================ */
  {
    slug: "cafeteria", category: "anim", year: "", client: t("Projeto autoral", "Personal project"), langs: [],
    title: t("Cafeteria", "Coffee Shop"),
    summary: t("Animação autoral.", "Personal animation."),
    video: { type: "youtube", id: "gFdf3arKs-w", aspect: "16/9" }
  },
  {
    slug: "colors", category: "anim", year: "", client: t("Projeto autoral", "Personal project"), langs: [],
    title: t("Colors", "Colors"),
    summary: t("Estudo de cor e movimento.", "A study in colour and motion."),
    video: { type: "youtube", id: "aoouZ0Z2ZL4", aspect: "16/9" }
  },
  {
    slug: "cubo-espacial", category: "anim", year: "", client: t("Projeto autoral", "Personal project"), langs: [],
    title: t("Cubo Espacial", "Space Cube"),
    summary: t("Animação autoral em formato vertical.", "Personal animation in vertical format."),
    video: { type: "youtube", id: "q85br8T6CfA", aspect: "9/16" }
  }
];

/* -------------------------------------------------------------------------
   VÍDEO COM IA — trabalhos feitos com IA. Por enquanto vazio.
   Mesmo formato dos projetos acima (slug, title, summary, video...).
   ------------------------------------------------------------------------- */
window.AI_PROJECTS = [];
