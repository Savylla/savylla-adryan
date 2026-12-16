/* ========================================
   SAVYLLA ADRYAN - Portfolio Audiovisual
   ======================================== */

// ----------------------------------------
// Dados dos projetos (reais)
// ----------------------------------------
const projetos = [
  {
    id: 68,
    nome: "Garagem Coletiva",
    categoria: "video",
    categoriaLabel: "Direção + Filmmaker",
    ano: "2017 - 2020",
    videoId: "",
    descricao: "Direção e Filmmaker nos projetos audiovisuais da Coletiva Garagem. Idealizado como um coletivo de produção audiovisual feito por e para mulheres que amam mulheres.",
    ficha: {
      "Função": "Direção e Filmmaker",
      "Marca": "Garagem Coletiva",
      "Projeto": "Produções Audiovisuais",
      "Tipo": "Coletivo Audiovisual",
      "Ano": "2017 - 2020"
    },
    videos: [
      { youtubeId: "flKhFJS4u8U", direcao: true, talento: "Tendinite" },
      { youtubeId: "2MYGc6lUzJQ", direcao: true, talento: "Conchinha" },
      { youtubeId: "AghqJJ8bfP0", direcao: true, talento: "O que é ser lésbica?" },
      { youtubeId: "Wp7oNIgtDow", direcao: true, talento: "Na Madruga Boladona" },
      { youtubeId: "YdDfLK_gFSg", direcao: true, talento: "Isopormácio" },
      { instagramUrl: "https://www.instagram.com/p/CBGTNDYH2Ae/", direcao: true, talento: "Presente de Aniversário" },
      { youtubeId: "NCDBzfPAjK0", direcao: true, talento: "Miami Beach Gay Pride" },
      { youtubeId: "sRbWaofh7fk", direcao: true, talento: "Deixe a Sapa Falar" }
    ],
    youtube: "https://www.youtube.com/@ColetivaGaragem",
    instagram: "https://www.instagram.com/coletivagaragem/",
    facebook: "https://www.facebook.com/coletivagaragem",
    galeria: []
  },
  {
    id: 67,
    nome: "Devassas",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2020",
    videoId: "",
    descricao: "Filmmaker na Campanha de divulgação da nova linha de roupas e estampas Devassas.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Devassas",
      "Projeto": "Campanha Nova Linha de Roupas e Estampas",
      "Tipo": "Campanha de Divulgação",
      "Ano": "2020"
    },
    videos: [
      { youtubeId: "8kdZVMwr3Gc", talento: "Devassas - Video 1" },
      { youtubeId: "zaRhDGWtjM0", talento: "Devassas - Video 2" },
      { youtubeId: "4fVpJOqWRjY", talento: "Devassas - Video 3" }
    ],
    instagram: "https://www.instagram.com/devassascom/",
    facebook: "https://www.facebook.com/devassascom",
    galeria: [
      "assets/projetos/devassas/foto-1.avif",
      "assets/projetos/devassas/foto-2.avif",
      "assets/projetos/devassas/foto-3.avif",
      "assets/projetos/devassas/foto-4.avif"
    ]
  },
  {
    id: 1,
    nome: "Dua Lipa - Radical Optimism",
    categoria: "design",
    categoriaLabel: "Design",
    ano: "2024",
    videoId: "",
    descricao: "Produção do material para a campanha de divulgação e lançamento no Brasil do álbum Radical Optimism da Dua Lipa.",
    ficha: {
      "Função": "Designer",
      "Marca": "Warner Music UK",
      "Projeto": "Álbum Radical Optimism - Dua Lipa",
      "Tipo": "Campanha de Divulgação",
      "Ano": "2024"
    },
    instagram: "https://www.instagram.com/dualipa/",
    youtube: "https://www.youtube.com/channel/UC-J-KZfRV8c13fOCkhXdLiQ",
    spotify: "https://open.spotify.com/intl-pt/artist/6M2wZ9GZgrQXHCFfjv46we?si=QVgMvEh-SYyEnA-C-a2EOA&nd=1&dlsi=e2ed800ec44c49d8",
    facebook: "https://www.facebook.com/DuaLipa",
    galeria: [
      "assets/projetos/warner-uk/foto-1.avif",
      "assets/projetos/warner-uk/foto-2.avif"
    ]
  },
  {
    id: 59,
    nome: "Warner Music Group",
    categoria: "fotografia",
    categoriaLabel: "Fotografia",
    ano: "2023",
    videoId: "",
    descricao: "Cobertura fotográfica da confraternização de fim de ano da Warner Music Brasil.",
    ficha: {
      "Função": "Fotógrafo",
      "Marca": "Warner Music Brasil",
      "Projeto": "Confraternização 2023",
      "Tipo": "Cobertura Fotográfica",
      "Ano": "2023"
    },
    youtube: "https://www.youtube.com/@warnermusicbrasil",
    instagram: "https://www.instagram.com/warnermusicbr/",
    tiktok: "https://www.tiktok.com/@warnermusicbr",
    galeria: [
      "assets/projetos/warner-confraternizacao/capa.avif",
      "assets/projetos/warner-confraternizacao/foto-1.avif",
      "assets/projetos/warner-confraternizacao/foto-2.avif",
      "assets/projetos/warner-confraternizacao/foto-3.avif",
      "assets/projetos/warner-confraternizacao/foto-4.avif",
      "assets/projetos/warner-confraternizacao/foto-5.avif"
    ]
  },
  {
    id: 62,
    nome: "#OrgulhoNãoPara Ambev",
    categoria: "design",
    categoriaLabel: "Design",
    ano: "2020",
    videoId: "",
    descricao: "Campanha de arrecadação através de twittada, a Ambev doou 1 real a cada tweet com a hashtag #OrgulhoNãoPara às ONGs Casinha, Casa 1 e Casarão Brasil. Somei nas artes de divulgação do projeto.",
    ficha: {
      "Função": "Designer",
      "Marca": "Casinha Acolhida / Ambev",
      "Projeto": "#OrgulhoNãoPara",
      "Tipo": "Campanha de Divulgação",
      "Ano": "2020"
    },
    website: "https://www.ambev.com.br/",
    website2: "https://www.b9.com.br/128294/ambev-lanca-manifesto-orgulhonaopara-com-rostos-iconicos-da-comunidade-lgbtqia-brasileira/",
    galeria: [
      "assets/projetos/orgulho-nao-para/capa.avif",
      "assets/projetos/orgulho-nao-para/foto-1.avif",
      "assets/projetos/orgulho-nao-para/foto-2.jpg"
    ]
  },
  {
    id: 61,
    nome: "Doritos Rainbow",
    categoria: "design",
    categoriaLabel: "Design",
    ano: "2020",
    videoId: "",
    descricao: "Campanha de criação da maior corrente de beijos pela internet. Cada beijo virtual enviado no site, a DORITOS®️ Rainbow doou R$1 real. Com meta de chegar em 1 milhão de beijos e reais! Auxiliei nas artes de divulgação do projeto.",
    ficha: {
      "Função": "Designer",
      "Marca": "Casinha Acolhida / Doritos",
      "Projeto": "Doritos Rainbow - 1Kiss1Donation",
      "Tipo": "Campanha de Divulgação",
      "Ano": "2020"
    },
    website: "https://www.doritos.com/",
    instagram: "https://www.instagram.com/doritosbrasil/",
    website2: "https://www.b9.com.br/127601/doritos-rainbow-lanca-campanha-1kiss1donation-com-meta-de-1-milhao-de-beijos-virtuais/",
    galeria: [
      "assets/projetos/doritos-rainbow/capa.avif",
      "assets/projetos/doritos-rainbow/foto-1.avif",
      "assets/projetos/doritos-rainbow/foto-2.png",
      "assets/projetos/doritos-rainbow/foto-3.jpg"
    ]
  },
  {
    id: 65,
    nome: "Linha Produções",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2020",
    videoId: "",
    descricao: "Filmmaker na Websérie Encontro com 8 Episódios em exibição no YouTube.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Linha Produções",
      "Projeto": "Websérie Encontro",
      "Tipo": "Websérie",
      "Ano": "2020"
    },
    youtube: "https://www.youtube.com/@LinhaProducoes",
    instagram: "https://www.instagram.com/linhaproducoes/",
    facebook: "https://www.facebook.com/linhaproducoesrj",
    galeria: [
      "assets/projetos/linha-producoes/capa.avif",
      "assets/projetos/linha-producoes/foto-1.avif"
    ],
    youtubePlaylist: "PLg-0c_LTgwGGwAkGWjSbzWnPkBktzEpg5"
  },
  {
    id: 66,
    nome: "Força da Terra",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2016",
    videoId: "",
    descricao: "Filmmaker no comercial de comemoração aos 20 anos da marca.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Força da Terra",
      "Projeto": "Comercial 20 Anos",
      "Tipo": "Comercial",
      "Ano": "2016"
    },
    videos: [
      { youtubeId: "Kl1GaslcCbA", talento: "Força da Terra 20 Anos" }
    ],
    website: "https://www.forcadaterra.com.br/",
    instagram: "https://www.instagram.com/forcadaterra/",
    facebook: "https://www.facebook.com/ForcaDaTerraCosmeticos",
    galeria: []
  },
  {
    id: 64,
    nome: "Doutora Drag",
    categoria: "video",
    categoriaLabel: "Edição de Vídeo",
    ano: "2020 - 2022",
    videoId: "",
    descricao: "Responsável pela edição dos vídeos do canal do Youtube \"Doutora Drag\", no período de 21/08/2020 à 09/02/2022 realizados pela Dimitra Vulcana. Com os roteiros de Danilo Carreiro.",
    ficha: {
      "Função": "Editor de Vídeo",
      "Marca": "Doutora Drag",
      "Projeto": "Canal Doutora Drag",
      "Tipo": "Edição de Vídeo",
      "Ano": "2020 - 2022"
    },
    youtube: "https://www.youtube.com/@DoutoraDrag",
    instagram: "https://www.instagram.com/dimitravulcana2/",
    galeria: [
      "assets/projetos/doutora-drag/capa.avif",
      "assets/projetos/doutora-drag/foto-1.avif",
      "assets/projetos/doutora-drag/foto-2.avif"
    ],
    youtubeGaleria: [
      "wX8OEUe6C4E",
      "i86cm9xpcYs"
    ]
  },
  {
    id: 63,
    nome: "Apsa",
    categoria: "design",
    categoriaLabel: "Design",
    ano: "2020",
    videoId: "",
    descricao: "Elaboração de projetos audiovisuais junto à equipe da agência Imaginatto, criação da identidade visual para o Instagram e Youtube e elaboração estratégica dos conteúdos.",
    ficha: {
      "Função": "Designer / Produtor Audiovisual",
      "Marca": "Apsa",
      "Projeto": "Identidade Visual e Conteúdo",
      "Tipo": "Design e Produção Audiovisual",
      "Ano": "2020"
    },
    website: "https://apsa.com.br/",
    instagram: "https://www.instagram.com/oficialapsa/",
    facebook: "https://www.facebook.com/oficialapsa",
    youtube: "https://www.youtube.com/watch?v=QBwiT53yL-k",
    galeria: [
      "assets/projetos/apsa/foto-2.avif"
    ],
    youtubeGaleria: [
      "QBwiT53yL-k"
    ]
  },
  {
    id: 60,
    nome: "Casinha Acolhida",
    categoria: "design",
    categoriaLabel: "Coordenação de Arte",
    ano: "2019 - 2023",
    videoId: "",
    descricao: "Participei da equipe de criação de conteúdo e produção de materiais gráficos pelo período de 2019 à 2023 atuando em diversas vertentes dos projetos da ONG, junto aos demais voluntários.",
    ficha: {
      "Função": "Coordenador de Arte",
      "Marca": "Casinha Acolhida",
      "Projeto": "Criação de Conteúdo e Materiais Gráficos",
      "Tipo": "Coordenação de Arte",
      "Ano": "2019 - 2023"
    },
    website: "https://casinha.ong/a-casinha/",
    instagram: "https://www.instagram.com/casinhaacolhida/",
    facebook: "https://www.facebook.com/casinhaacolhida",
    linkedin: "https://www.linkedin.com/company/casinhaacolhida/posts/?feedView=all",
    galeria: [
      "assets/projetos/casinha-acolhida/capa.avif",
      "assets/projetos/casinha-acolhida/foto-1.avif",
      "assets/projetos/casinha-acolhida/foto-2.avif",
      "assets/projetos/casinha-acolhida/foto-3.avif",
      "assets/projetos/casinha-acolhida/artes-3.avif",
      "assets/projetos/casinha-acolhida/artes-6.avif",
      "assets/projetos/casinha-acolhida/artes-7.avif",
      "assets/projetos/casinha-acolhida/batalha-lipsync-2_edited.avif",
      "assets/projetos/casinha-acolhida/casinha-de-portas-abertas-2_edited.avif",
      "assets/projetos/casinha-acolhida/casinha-de-portas-abertas-3.avif",
      "assets/projetos/casinha-acolhida/casinha-festa-de-5-anos.avif",
      "assets/projetos/casinha-acolhida/casinha-festa-de-5-anos-1.avif",
      "assets/projetos/casinha-acolhida/casinha-festa-de-5-anos-2.avif",
      "assets/projetos/casinha-acolhida/casinha-festa-de-5-anos-3.avif",
      "assets/projetos/casinha-acolhida/3198ad_696e96b8941e4aa687e7c2e0b29fcfd8~mv2.avif",
      "assets/projetos/casinha-acolhida/3198ad_790b43bfffe0436a9a49fbea2feba699~mv2.avif",
      "assets/projetos/casinha-acolhida/3198ad_8f87d29683534b3ba978c88d555aee5a~mv2.avif",
      "assets/projetos/casinha-acolhida/trapezio-cultural-2.avif",
      "assets/projetos/casinha-acolhida/trapezio-cultural-3.avif"
    ]
  },
  {
    id: 2,
    nome: "Alma Festival",
    categoria: "fotografia",
    categoriaLabel: "Fotografia",
    ano: "2024",
    videoId: "",
    descricao: "Junto à 4Fly, realizei fotos da área VIP do Alma Festival.",
    ficha: {
      "Função": "Fotógrafo",
      "Parceria": "4Fly",
      "Tipo": "Cobertura Fotográfica",
      "Área": "VIP",
      "Ano": "2024"
    },
    instagram: "https://www.instagram.com/almafestivalbr/",
    website: "https://4fly.pixieset.com/alma130724/album6/",
    galeria: [
      "assets/projetos/alma-festival/Savylla-Alma-3.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-6.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-9.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-11.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-12.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-15.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-16.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-19.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-20.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-23.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-24.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-25.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-26.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-27.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-29.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-34.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-36.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-38.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-39.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-40.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-41.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-44.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-46.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-48.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-53.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-54.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-56.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-61.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-62.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-63.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-64.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-65.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-66.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-67.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-68.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-70.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-80.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-81.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-82.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-85.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-90.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-92.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-93.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-95.jpg",
      "assets/projetos/alma-festival/Savylla-Alma-99.jpg"
    ]
  },
  {
    id: 3,
    nome: "Acampamento do Medo 1",
    categoria: "fotografia",
    categoriaLabel: "Fotografia + Edição",
    ano: "2024",
    videoId: "",
    descricao: "Captação e edição fotográfica do Making Of e material de divulgação da série Acampamento do Medo 1 para o canal do YouTube dos Irmãos Scribel.",
    ficha: {
      "Função": "Fotógrafo + Editor",
      "Marca": "Irmãos Scribel",
      "Projeto": "Acampamento do Medo 1",
      "Tipo": "Making Of + Divulgação",
      "Plataforma": "YouTube",
      "Ano": "2024"
    },
    instagram: "https://www.instagram.com/viniciusscribel/",
    instagram2: "https://www.instagram.com/gabrielscribel/",
    youtube: "https://www.youtube.com/c/Irm%C3%A3osScribel",
    youtubeVideo: "https://www.youtube.com/watch?v=CXS_WAV1x2g",
    tiktok: "https://www.tiktok.com/@irmaosscribel",
    galeria: [
      "assets/projetos/acampamento-medo-1/foto-1.avif",
      "assets/projetos/acampamento-medo-1/foto-2.avif",
      "assets/projetos/acampamento-medo-1/foto-3.avif",
      "assets/projetos/acampamento-medo-1/foto-4.avif",
      "assets/projetos/acampamento-medo-1/foto-5.avif"
    ]
  },
  {
    id: 58,
    nome: "Acampamento do Medo 2",
    categoria: "fotografia",
    categoriaLabel: "Fotografia + Edição",
    ano: "2024",
    videoId: "",
    descricao: "Captação e edição fotográfica do Making Of e material de divulgação do filme Acampamento do Medo 2 para o canal do YouTube dos Irmãos Scribel.",
    ficha: {
      "Função": "Fotógrafo + Editor",
      "Marca": "Irmãos Scribel",
      "Projeto": "Acampamento do Medo 2",
      "Tipo": "Making Of + Divulgação",
      "Plataforma": "YouTube",
      "Ano": "2024"
    },
    instagram: "https://www.instagram.com/viniciusscribel/",
    instagram2: "https://www.instagram.com/gabrielscribel/",
    youtube: "https://www.youtube.com/c/Irm%C3%A3osScribel",
    youtubeVideo: "https://www.youtube.com/watch?v=ZSXp56GNEc8",
    tiktok: "https://www.tiktok.com/@irmaosscribel",
    galeria: [
      "assets/projetos/acampamento-medo-2/foto-1.avif",
      "assets/projetos/acampamento-medo-2/foto-2.avif",
      "assets/projetos/acampamento-medo-2/foto-3.avif",
      "assets/projetos/acampamento-medo-2/foto-4.avif",
      "assets/projetos/acampamento-medo-2/foto-5.avif",
      "assets/projetos/acampamento-medo-2/foto-6.avif",
      "assets/projetos/acampamento-medo-2/foto-7.avif"
    ]
  },
  {
    id: 5,
    nome: "ONG Casinha Acolhida",
    categoria: "design",
    categoriaLabel: "Coordenação de Arte",
    ano: "2019 - 2024",
    videoId: "",
    descricao: "Realização da criação e produção dos materiais gráficos e físicos das diversas vertentes dos projetos da ONG, junto aos demais voluntários.",
    ficha: {
      "Função": "Coordenador de Arte",
      "Marca": "ONG Casinha Acolhida",
      "Tipo": "Materiais Gráficos e Físicos",
      "Período": "2019 - 2024",
      "Formato": "Voluntariado"
    },
    galeria: [
      "assets/projetos/casinha-acolhida-1.jpg",
      "assets/projetos/casinha-acolhida-2.jpg",
      "assets/projetos/casinha-acolhida-3.jpg"
    ]
  },
  {
    id: 6,
    nome: "Dalla Cervejaria",
    categoria: "video",
    categoriaLabel: "Som + Produção",
    ano: "2023",
    videoId: "",
    descricao: "Comercial para a chegada da cerveja Dalla no RJ. Com a Direção, Captação e Edição de Mariana Godois.",
    ficha: {
      "Função": "Captação de Som + Assistência de Produção",
      "Marca": "Dalla Cervejaria",
      "Direção": "Mariana Godois",
      "Tipo": "Comercial",
      "Locação": "Rio de Janeiro, RJ",
      "Ano": "2023"
    },
    galeria: [
      "assets/projetos/dalla-1.jpg",
      "assets/projetos/dalla-2.jpg"
    ]
  },
  {
    id: 7,
    nome: "BRAX Sports Assets",
    categoria: "video",
    categoriaLabel: "Captação de Som",
    ano: "2023",
    videoId: "",
    descricao: "Conteúdo de divulgação para promover o camarote Maracã Prime no jogo do Brasileirão (Flamengo x Fortaleza), atendendo à BRAX. Com Direção, Captação e Edição de Mariana Godois. Fotografia de Thaty Aguiar.",
    ficha: {
      "Função": "Captação de Som",
      "Marca": "BRAX Sports Assets",
      "Projeto": "Camarote Maracã Prime",
      "Direção": "Mariana Godois",
      "Fotografia": "Thaty Aguiar",
      "Tipo": "Conteúdo de Divulgação",
      "Ano": "2023"
    },
    galeria: [
      "assets/projetos/brax-1.jpg",
      "assets/projetos/brax-2.jpg"
    ]
  },
  {
    id: 9,
    nome: "Teçá Arte e Cultura",
    categoria: "motion",
    categoriaLabel: "Edição de Vídeo",
    ano: "2023",
    videoId: "",
    descricao: "Produção de Reels no Instagram para uso como vitrine virtual, sendo vídeos comerciais de agradecimento aos apoiadores do espetáculo teatral.",
    ficha: {
      "Função": "Editor de Vídeo",
      "Marca": "Teçá - Arte e Cultura",
      "Tipo": "Reels / Conteúdo Social",
      "Plataforma": "Instagram",
      "Ano": "2023"
    },
    galeria: [
      "assets/projetos/teca-1.jpg",
      "assets/projetos/teca-2.jpg"
    ]
  },
  {
    id: 10,
    nome: "Espetáculo Entretenimento",
    categoria: "video",
    categoriaLabel: "Produção de Campo",
    ano: "2023",
    videoId: "",
    descricao: "Cobrindo o desfile da rainha de bateria Kelly Jorge (locutora da rádio Tupí), na nova Intendente Magalhães pela G.R.E.S. Sereno de Campo Grande. Executando pela equipe do empresário Raphael Almeida. Com a produção executiva da Camille Aboud. Criação de Mídia Kit da Kelly Jorge e arte para divulgação.",
    ficha: {
      "Função": "Produção de Campo + Design",
      "Marca": "Espetáculo Entretenimento",
      "Artista": "Kelly Jorge",
      "Produção Executiva": "Camille Aboud",
      "Empresário": "Raphael Almeida",
      "Tipo": "Cobertura + Mídia Kit",
      "Ano": "2023"
    },
    galeria: [
      "assets/projetos/espetaculo-1.jpg",
      "assets/projetos/espetaculo-2.jpg"
    ]
  },
  {
    id: 11,
    nome: "Imaginatto",
    categoria: "video",
    categoriaLabel: "Videomaker + Design",
    ano: "2020 - 2023",
    videoId: "",
    descricao: "Produção remota de projetos audiovisuais junto à equipe da agência, elaborando identidade visual para os projetos das marcas e tendo participação na execução estratégica dos conteúdos focados em resultados de engajamento.",
    ficha: {
      "Função": "Videomaker e Designer",
      "Marca": "Agência Imaginatto",
      "Tipo": "Produção Audiovisual + Identidade Visual",
      "Formato": "Remoto",
      "Período": "2020 - 2023"
    },
    galeria: [
      "assets/projetos/imaginatto-1.jpg",
      "assets/projetos/imaginatto-2.jpg",
      "assets/projetos/imaginatto-3.jpg"
    ]
  },
  {
    id: 12,
    nome: "Doutora Drag",
    categoria: "motion",
    categoriaLabel: "Edição + Motion",
    ano: "2021 - 2022",
    videoId: "",
    descricao: "Edição para o canal do YouTube \"Doutora Drag\", realizado pela Dimitra Vulcana. Com roteiros de Danilo Carreiro, sincronizando a edição aos vídeos de intérprete de libras. Criação de vinhetas e nova identidade visual do canal.",
    ficha: {
      "Função": "Editor de Vídeo + Motion Designer",
      "Marca": "Doutora Drag / Dimitra Vulcana",
      "Roteiro": "Danilo Carreiro",
      "Plataforma": "YouTube",
      "Tipo": "Edição + Vinhetas + ID Visual",
      "Período": "2021 - 2022"
    },
    galeria: [
      "assets/projetos/doutora-drag-1.jpg",
      "assets/projetos/doutora-drag-2.jpg",
      "assets/projetos/doutora-drag-3.jpg"
    ]
  },
  {
    id: 13,
    nome: "Imagem Integrada",
    categoria: "motion",
    categoriaLabel: "Videomaker + Motion + Design",
    ano: "2021",
    videoId: "",
    descricao: "Produção de material para divulgação da clínica na Barra da Tijuca (RJ), para as redes sociais do cliente. Captação, edição e motion do comercial. Criação da identidade visual para a clínica Imagem Integrada, com o objetivo de comunicar e realizar de uma melhor maneira o contato com seus clientes através dos meios digitais e físicos.",
    ficha: {
      "Função": "Videomaker + Motion Designer + Designer",
      "Marca": "Clínica Imagem Integrada",
      "Tipo": "Comercial + Identidade Visual",
      "Locação": "Barra da Tijuca, RJ",
      "Ano": "2021"
    },
    galeria: [
      "assets/projetos/imagem-integrada-1.jpg",
      "assets/projetos/imagem-integrada-2.jpg",
      "assets/projetos/imagem-integrada-3.jpg"
    ]
  },
  {
    id: 14,
    nome: "Linha Produções",
    categoria: "video",
    categoriaLabel: "Câmera + Motion",
    ano: "2020",
    videoId: "",
    descricao: "Websérie Encontro da Linha Produções com 8 episódios em exibição no YouTube.",
    ficha: {
      "Função": "Câmera + Motion + Masterização",
      "Marca": "Linha Produções",
      "Tipo": "Websérie",
      "Episódios": "8",
      "Plataforma": "YouTube",
      "Ano": "2020"
    },
    galeria: [
      "assets/projetos/linha-producoes-1.jpg",
      "assets/projetos/linha-producoes-2.jpg"
    ]
  },
  {
    id: 15,
    nome: "Força da Terra",
    categoria: "video",
    categoriaLabel: "Videomaker",
    ano: "2020",
    videoId: "",
    descricao: "Produção do comercial de comemoração aos 20 anos da empresa.",
    ficha: {
      "Função": "Videomaker",
      "Marca": "Força da Terra",
      "Tipo": "Comercial Institucional",
      "Motivo": "Comemoração 20 anos",
      "Ano": "2020"
    },
    galeria: [
      "assets/projetos/forca-terra-1.jpg",
      "assets/projetos/forca-terra-2.jpg"
    ]
  },
  {
    id: 16,
    nome: "Devassas",
    categoria: "video",
    categoriaLabel: "Produção + Edição",
    ano: "2020",
    videoId: "",
    descricao: "Campanha de divulgação da nova linha de roupas e estampas da Devassas. Fotografia de Victor Vieira.",
    ficha: {
      "Função": "Assistência de Produção + Edição de Vídeo",
      "Marca": "Devassas",
      "Fotografia": "Victor Vieira",
      "Tipo": "Campanha de Moda",
      "Ano": "2020"
    },
    galeria: [
      "assets/projetos/devassas-1.jpg",
      "assets/projetos/devassas-2.jpg"
    ]
  },
  {
    id: 17,
    nome: "Coletiva Garagem",
    categoria: "video",
    categoriaLabel: "Direção + Videomaker + Design",
    ano: "2018 - 2020",
    videoId: "",
    descricao: "Produção de vídeo e arte (captação e edição) para os projetos e redes sociais da Coletiva Garagem. Idealizado como um coletivo de produção audiovisual feito por e para mulheres que amam mulheres.",
    ficha: {
      "Função": "Direção + Videomaker + Motion + Design",
      "Marca": "Coletiva Garagem",
      "Tipo": "Produção Audiovisual + Arte",
      "Formato": "Vídeo + Design",
      "Período": "2018 - 2020"
    },
    galeria: [
      "assets/projetos/coletiva-garagem-1.jpg",
      "assets/projetos/coletiva-garagem-2.jpg",
      "assets/projetos/coletiva-garagem-3.jpg"
    ]
  },
  {
    id: 18,
    nome: "Drogasil",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025 - 2026",
    videoId: "",
    descricao: "Produção de conteúdo para TikTok da Drogasil com diversos creators, incluindo Daniela Castelo, Débora Melo, Julia Helen, Larissa Venturini, Yago Capita, Andrei Lamberg, Murilo Amorim, Thays Godinho Ribeiro, Anny Melo e Quéren Hapuque. Ampla série de produções entre fevereiro de 2025 e fevereiro de 2026.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Drogasil",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Período": "Fev 2025 - Fev 2026"
    },
    videos: [
      { youtubeId: "5rciUtPVuL0", direcao: true, talento: "Daniela Castelo" },
      { youtubeId: "iSFowsarqrQ", talento: "Débora Melo" },
      { youtubeId: "CfLLQlnjgkg", talento: "Débora Melo" },
      { youtubeId: "C_1KwT9qjWo", talento: "Daniela Castelo" },
      { youtubeId: "tTeTbjNalJY", talento: "Frederico Volkmann" },
      { youtubeId: "DlqE5_TP6L0", talento: "Frederico Volkmann" },
      { youtubeId: "Pwqr0TFxOAo", direcao: true, talento: "Quézia Castro" },
      { youtubeId: "MSv7PkJwgvU", direcao: true, talento: "Quézia Castro" },
      { youtubeId: "HN4I6uBSLuY", talento: "Clara Giffoni" },
      { youtubeId: "9jKktlUZVqc", talento: "Julia Helen" },
      { youtubeId: "X4SLuPfPzlQ", talento: "Julia Helen" },
      { youtubeId: "JAsHoP3Y214", talento: "Julia Helen" },
      { youtubeId: "VwR9ksjnl0w", talento: "Julia Helen" },
      { youtubeId: "ThbjiI7GgVI", direcao: true, talento: "Larissa Venturini" },
      { youtubeId: "4Uofj7ZBmtw", direcao: true, talento: "Larissa Venturini" },
      { youtubeId: "3vt2ctF6ZBg", direcao: true, talento: "Larissa Venturini" },
      { youtubeId: "Oo5AF_iUASU", direcao: true, talento: "Larissa Venturini" },
      { youtubeId: "bCQmkH50a8s", direcao: true, talento: "Yago Capita" },
      { youtubeId: "VUx0Rxx0_no", talento: "Andrei Lamberg" },
      { youtubeId: "ZCgxHei4D6I", talento: "Andrei Lamberg" },
      { youtubeId: "tMDNOb91s1Q", talento: "Andrei Lamberg" },
      { youtubeId: "fopYpuObULw", talento: "Murilo Amorim" },
      { youtubeId: "UbxUor7dgD4", talento: "Murilo Amorim" },
      { youtubeId: "PNNXRIiaq5U", talento: "Murilo Amorim" },
      { youtubeId: "3vRmgWKQ-KI", talento: "Murilo Amorim" },
      { youtubeId: "wTgDYMoxXkY", talento: "Thays Godinho Ribeiro" },
      { youtubeId: "NVcXhACOIx4", talento: "Thays Godinho Ribeiro" },
      { youtubeId: "GbXPStW3ICo", talento: "Thays Godinho Ribeiro" },
      { youtubeId: "WID5OYWU8xY", talento: "Thays Godinho Ribeiro" },
      { youtubeId: "wV5lv_6-grk", talento: "Anny Melo" },
      { youtubeId: "BJvLyfX2h5A", talento: "Anny Melo" },
      { youtubeId: "n9aPlT6_KqE", direcao: true, talento: "Quéren Hapuque" },
      { youtubeId: "9bpjUvES1K4", talento: "Anny Melo" },
      { youtubeId: "zyTZ9ZawHDQ", talento: "Anny Melo" },
      { youtubeId: "WzLgP64ctkw", direcao: true, talento: "Quéren Hapuque" },
      { youtubeId: "nxfehOV9_vE", direcao: true, talento: "Quéren Hapuque" },
      { youtubeId: "an_wiA3e7mU", direcao: true, talento: "Quéren Hapuque" },
      { youtubeId: "73HEDSjMaq0", talento: "Lívia Lima" },
      { youtubeId: "-WnlPFEMdFg", talento: "Lívia Lima" },
      { youtubeId: "O_Y6-vdgDDY", talento: "Frederico Volkmann" },
      { youtubeId: "_aTr2OMEiPs", talento: "Lívia Lima" },
      { youtubeId: "dpBXykL1CRM", talento: "Frederico Volkmann" },
      { youtubeId: "y5_iDsHXKRE", talento: "Frederico Volkmann" },
      { youtubeId: "gexMpN0aSZE", talento: "Lívia Lima" },
      { youtubeId: "cZurkdSZDec", talento: "Frederico Volkmann" },
      { youtubeId: "W2SpYLt4d9A", talento: "Yago Capita" },
      { youtubeId: "OIC_kkT4u-o", talento: "Yago Capita" },
      { youtubeId: "GL8dWgbun18", talento: "Yago Capita" },
      { youtubeId: "tx2GDqTC7r4", talento: "Yago Capita" },
      { youtubeId: "k58aVMVH9Sw", direcao: true, talento: "Carolina Cruz" },
      { arquivo: "86a8b88bk", talento: "Pedro Ruivo" },
      { arquivo: "86aatddev", talento: "Carolina Cruz" },
      { arquivo: "86ab5u99d", talento: "Carolina Malagutti" },
      { arquivo: "86a7nafcb", talento: "Renan Teiva" },
      { arquivo: "86a8b88ca", talento: "Lívia Lima" },
      { arquivo: "86aatddfd", talento: "Carolina Cruz" },
      { arquivo: "86ab5u9a0", talento: "Carolina Malagutti" },
      { arquivo: "86a8b88d9", talento: "Lívia Lima" },
      { arquivo: "86ab5u9ap", talento: "Carolina Malagutti" },
      { arquivo: "86a8b88e2", talento: "Lívia Lima" },
      { arquivo: "86a8yap29", direcao: true, talento: "Yago Capita" },
      { arquivo: "86aatddgf", talento: "Carolina Cruz" },
      { arquivo: "86ab5u9c1", talento: "Carolina Malagutti" },
      { arquivo: "86a7nafeh", talento: "Renan Teiva" },
      { arquivo: "86a8b88eq", talento: "Pedro Ruivo" },
      { arquivo: "86a7naff5", talento: "Renan Teiva" },
      { arquivo: "86a8b88f3", talento: "Lívia Lima" },
      { arquivo: "86a8yap9m", direcao: true, talento: "Yago Capita" },
      { arquivo: "86a8b88f9", talento: "Pedro Ruivo" },
      { arquivo: "86a8yapd4", direcao: true, talento: "Yago Capita" },
      { arquivo: "86a7nafg7", talento: "Renan Teiva" },
      { arquivo: "86a8b88fq", talento: "Pedro Ruivo" }
    ],
    galeria: []
  },
  {
    id: 19,
    nome: "Mercado Pago",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025",
    videoId: "",
    descricao: "Projetos extensos de filmagem e direção de conteúdo para TikTok do Mercado Pago, com diversos talentos e creators. Produções realizadas entre março e outubro de 2025.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Mercado Pago",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Período": "Mar - Out 2025"
    },
    videos: [
      { youtubeId: "dxdNxe9Zzg4", direcao: true, talento: "Nalu Moura" },
      { youtubeId: "9iCdW6UJc-o", direcao: true, talento: "Nalu Moura" },
      { youtubeId: "zxeRSTxanAY", talento: "Nalu Moura" },
      { youtubeId: "d0qnoEjHgOM", talento: "Daniela Castelo" },
      { youtubeId: "m4u72jlB-Tw", talento: "Daniela Castelo" },
      { youtubeId: "-o7dERVmDUA", talento: "Daniela Castelo" },
      { youtubeId: "lXiBZ6NHzHM", talento: "Daniela Castelo" },
      { youtubeId: "ckrM_e-58Zs", direcao: true, talento: "Raphael Monteiro" },
      { youtubeId: "vEAYovMcRnM", talento: "Raphael Monteiro" },
      { youtubeId: "DoWeEwO9Eb8", talento: "Raphael Monteiro" },
      { youtubeId: "F4qxnn5gmHM", talento: "Raphael Monteiro" },
      { youtubeId: "FgF_fDoVYXk", talento: "Maria Souza" },
      { youtubeId: "W3cPrLIoQms", talento: "João Mendes" },
      { youtubeId: "og-ujl2b2X4", talento: "Maria Souza" },
      { youtubeId: "vVuiNZk6zKc", talento: "Maria Souza" },
      { youtubeId: "bMkx1BOe44U", talento: "João Mendes" },
      { youtubeId: "sYB5NegUsbk", talento: "João Mendes" },
      { youtubeId: "mKAlH0IPnYs", talento: "João Mendes" },
      { youtubeId: "hvzXSqK7ysk", talento: "Maria Souza" },
      { youtubeId: "oE_jYqTHzAU", talento: "Loretta Martins" },
      { youtubeId: "cBGTodEPCuU", talento: "Loretta Martins" },
      { youtubeId: "XuL7wexZg6g", talento: "Loretta Martins" },
      { youtubeId: "v6esQrHSqlU", talento: "Loretta Martins" },
      { youtubeId: "ez-at7lP7HY", talento: "Frederico Volkmann" },
      { youtubeId: "yVjto8K7BqQ", talento: "Frederico Volkmann" },
      { youtubeId: "RWnOjv4W9po", talento: "Frederico Volkmann" },
      { youtubeId: "TTP5YQles-k", talento: "Frederico Volkmann" },
      { youtubeId: "z490SYGwyBE", talento: "Renan Teiva" },
      { youtubeId: "rI1Avy1hz1c", talento: "Renan Teiva" },
      { youtubeId: "bhDld0yNZUw", talento: "Renan Teiva" },
      { youtubeId: "jInRNm1CRSw", talento: "Renan Teiva" },
      { youtubeId: "Od1BqBgoJ9c", talento: "Vitória Rodrigues" },
      { youtubeId: "6xUcrJaAO10", talento: "Raphael Monteiro" },
      { youtubeId: "mO27JR1aYGw", talento: "Raphael Monteiro" },
      { youtubeId: "0T9tXKLZG2I", talento: "Vitória Rodrigues" },
      { youtubeId: "dFBLa-oVYV0", talento: "Raphael Monteiro" },
      { youtubeId: "SfxQcOjKLU4", talento: "Vitória Rodrigues" },
      { youtubeId: "izoH41Te-Vw", talento: "Vitória Rodrigues" },
      { youtubeId: "xDe-4vMFMGM", talento: "Antônio Bastos" },
      { youtubeId: "-NSvoAL99pM", talento: "Marcelo Klein" },
      { youtubeId: "cwhzu-foUs0", talento: "Marcelo Klein" },
      { youtubeId: "NT3ixIxn9Fc", talento: "Antônio Bastos" },
      { youtubeId: "Y3Ha-wHWAiA", talento: "Antônio Bastos" },
      { youtubeId: "0UvgfcS8l34", talento: "Marcelo Klein" },
      { youtubeId: "TtfjanvFocw", talento: "Marcelo Klein" },
      { youtubeId: "ratqvzQX73Y", talento: "Antônio Bastos" },
      { youtubeId: "CVmumik2hnw", talento: "Daniela Castelo" },
      { youtubeId: "Mh_TPDkDH70", talento: "André Lemos" },
      { arquivo: "86aanbn59", talento: "André Lemos" },
      { arquivo: "86abj0m4d", talento: "Daniela Castelo" },
      { arquivo: "86aanbn5j", talento: "André Lemos" },
      { arquivo: "86abh2zz3", talento: "Amanda Ribeiro" },
      { arquivo: "86aanbn62", talento: "André Lemos" },
      { arquivo: "86abh2zzv", talento: "Amanda Ribeiro" },
      { arquivo: "86abj0m70", talento: "André Lemos" },
      { arquivo: "86aanbn6j", talento: "Loretta Martins" },
      { arquivo: "86abj0m7m", talento: "André Lemos" },
      { arquivo: "86abj0mcu", talento: "Letícia Pedro" },
      { arquivo: "86aanbn72", talento: "Loretta Martins" },
      { arquivo: "86abj0mdk", talento: "Letícia Pedro" },
      { arquivo: "86aanbn7f", talento: "Loretta Martins" },
      { arquivo: "86abj0mam", talento: "André Lemos" },
      { arquivo: "86aanbn7p", talento: "Loretta Martins" },
      { arquivo: "86abhz16g", talento: "Raphael Monteiro" },
      { arquivo: "86abj0mcm", talento: "Daniela Castelo" },
      { arquivo: "86aanbn80", talento: "André Lemos" },
      { arquivo: "86abj0mdj", talento: "Daniela Castelo" },
      { arquivo: "86a8e3hgr", talento: "Nalu Moura" }
    ],
    galeria: []
  },
  {
    id: 20,
    nome: "Magazine Luiza",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025 - 2026",
    videoId: "",
    descricao: "Produção de conteúdo para TikTok da Magazine Luiza, atendendo a campanhas de divulgação com múltiplos creators.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Magazine Luiza",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025 - 2026"
    },
    videos: [
      { youtubeId: "-f56zYQ3fDA", direcao: true, talento: "Letícia Machado" },
      { youtubeId: "6ZMZNKIWJ4c", direcao: true, talento: "Karol Alves" },
      { youtubeId: "Aq1O9dt5xWI", direcao: true, talento: "Julia Helen" },
      { youtubeId: "nmyY1x5cS_Y", direcao: true, talento: "Karol Alves" },
      { youtubeId: "o38LV90mbXA", direcao: true, talento: "Julia Helen" },
      { youtubeId: "ukGK-l6WyMU", direcao: true, talento: "Drico Alves" },
      { youtubeId: "Yzyqr_sNQNk", direcao: true, talento: "Drico Alves" },
      { youtubeId: "KVFNqq-0B6M", talento: "Drico Alves" },
      { youtubeId: "GQn-bgQy1XU", talento: "Samia Abreu" },
      { youtubeId: "uyJf71ov1Uo", talento: "Drico Alves" },
      { youtubeId: "NzpLW_es2JA", talento: "Samia Abreu" },
      { youtubeId: "k3ozkk3OZVM", talento: "Pedro Pires" },
      { youtubeId: "LoOTy7du6Iw", direcao: true, talento: "Bruna Noronha" },
      { youtubeId: "7Z1O-UByi_M", direcao: true, talento: "Bruna Noronha" },
      { youtubeId: "OqvXQHW-CTs", direcao: true, talento: "Bruna Noronha" },
      { youtubeId: "0PY15VxyeTU", direcao: true, talento: "Bruna Noronha" },
      { youtubeId: "5jbZ5utFLyY", talento: "Lara Gay" },
      { youtubeId: "d2t2Pi6X0XQ", talento: "Lara Gay" },
      { youtubeId: "WQqyTjkW67I", talento: "Lara Gay" },
      { youtubeId: "3-hSdScDuqM", talento: "Lara Gay" },
      { youtubeId: "cFIjWD32UB0", talento: "Quéren Hapuque" },
      { youtubeId: "872RY8rhtxw", talento: "Quéren Hapuque" },
      { youtubeId: "vPQww1qTQrs", talento: "Quéren Hapuque" },
      { youtubeId: "yDUXW76PUmk", talento: "Lara Gay" },
      { youtubeId: "aQG2M8aLwfA", talento: "Lara Gay" },
      { youtubeId: "ugzawOFiRLg", talento: "Lara Gay" },
      { youtubeId: "nrWPZMy85Ys", talento: "Lara Gay" },
      { youtubeId: "7G_XcintAnE", talento: "Lara Gay" },
      { youtubeId: "GbRmuDDoU9M", talento: "Lara Gay" },
      { youtubeId: "KS0rgWmvGzc", talento: "Lara Gay" },
      { youtubeId: "g-MEwRKpeT4", talento: "Lara Gay" },
      { youtubeId: "VSz0gSqmiDE", direcao: true, talento: "Bruna Noronha" },
      { youtubeId: "Uu36LkjoKtc", direcao: true, talento: "Bruna Noronha" },
      { youtubeId: "xux8Z7bUgpY", direcao: true, talento: "Quezia Castro" },
      { youtubeId: "5qStD36HNoQ", direcao: true, talento: "Quezia Castro" },
      { youtubeId: "ubhaAB_eEjk", direcao: true, talento: "Quéren Hapuque" },
      { youtubeId: "r5UP4Wt0h3M", direcao: true, talento: "Quéren Hapuque" },
      { arquivo: "86a7vmac8", talento: "Pedro Pires" },
      { arquivo: "86a8m7m46", talento: "Bruna Noronha" },
      { arquivo: "86aawfdta", talento: "Quéren Hapuque" },
      { arquivo: "86a7haq8y", talento: "Luccas Abreu" },
      { arquivo: "86a8m7m5j", talento: "Bruna Noronha" },
      { arquivo: "86a7pgn9b", talento: "Drico Alves" },
      { arquivo: "17tw8yvnkhm", direcao: true, talento: "Bruna Noronha" },
      { arquivo: "86a7haq9e", talento: "Letícia Machado" },
      { arquivo: "86a8m7m6u", talento: "Bruna Noronha" },
      { arquivo: "86a8m7m7f", talento: "Bruna Noronha" },
      { arquivo: "86a7haqb1", direcao: true, talento: "Renan Teiva" }
    ],
    galeria: []
  },
  {
    id: 21,
    nome: "Raia",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025 - 2026",
    videoId: "",
    descricao: "Campanhas de conteúdo para TikTok da Raia com múltiplos criadores de conteúdo, entre março de 2025 e fevereiro de 2026.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Raia",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Período": "Mar 2025 - Fev 2026"
    },
    videos: [
      { youtubeId: "NEHleVfNaZQ", talento: "Loretta Martins" },
      { youtubeId: "Hef2F2YkWBY", talento: "Loretta Martins" },
      { youtubeId: "dmVpaBDXIqI", talento: "Frederico Volkmann" },
      { youtubeId: "bxIgQU1I9RE", talento: "Frederico Volkmann" },
      { youtubeId: "2dy78GzXYmI", direcao: true, talento: "Quézia Castro" },
      { youtubeId: "etwKYRii-PQ", direcao: true, talento: "Quézia Castro" },
      { youtubeId: "1joTeMnRzns", talento: "Ana Claudia Padilha" },
      { youtubeId: "PExvD8hVBlQ", talento: "Clara Giffoni" },
      { youtubeId: "gY-Qb8YOP1A", direcao: true, talento: "Frederico Volkmann" },
      { youtubeId: "STDiMaj-5hE", direcao: true, talento: "Frederico Volkmann" },
      { youtubeId: "433JzW9eKY0", direcao: true, talento: "Frederico Volkmann" },
      { youtubeId: "IsYjN2K7zkw", direcao: true, talento: "Frederico Volkmann" },
      { youtubeId: "3u9MuBy1MA8", talento: "Clara Giffoni" },
      { youtubeId: "LgtyB5yGwk0", direcao: true, talento: "Quézia Castro" },
      { youtubeId: "3JxtXPL1IkQ", direcao: true, talento: "Quézia Castro" },
      { youtubeId: "NrwwmOnYfUk", direcao: true, talento: "Quézia Castro" },
      { youtubeId: "9Kc2cyKRb7Q", direcao: true, talento: "Quézia Castro" },
      { youtubeId: "kGZHDLwl_5E", direcao: true, talento: "Frederico Volkmann" },
      { youtubeId: "E4wm7LWDHGA", direcao: true, talento: "Frederico Volkmann" },
      { youtubeId: "rEGK16dni-8", talento: "Frederico Volkmann" },
      { youtubeId: "kW0yqcZoiMs", direcao: true, talento: "Carol Gomes" },
      { youtubeId: "4gqaftd-Wno", talento: "Carol Gomes" },
      { youtubeId: "1Ptzf4q0f-0", talento: "Carol Gomes" },
      { youtubeId: "-m7qP5pd9xQ", talento: "Carol Gomes" },
      { youtubeId: "-SiLgbLMipY", talento: "Carolina Malagutti" },
      { youtubeId: "IdynLiO1-Dk", talento: "Carolina Malagutti" },
      { youtubeId: "879bcwYfPKg", talento: "Carolina Malagutti" },
      { youtubeId: "metF5HqeBy0", talento: "Carolina Malagutti" },
      { youtubeId: "DVo5UwG7zSU", talento: "Loretta Martins" },
      { youtubeId: "oSLYs1TB22A", talento: "Mariana Braga" },
      { youtubeId: "ZUQlSJj1fAE", talento: "Mariana Braga" },
      { youtubeId: "THQYuflaSYU", talento: "Mariana Braga" },
      { youtubeId: "PYQ-HQhlDFU", talento: "Andrei Lamberg" },
      { youtubeId: "3tsSZqYuNlQ", talento: "Mariana Braga" },
      { youtubeId: "9Bu4B6Vjcns", talento: "Julia Nogueira" },
      { youtubeId: "K-FR4hVqPRc", talento: "Julia Nogueira" },
      { youtubeId: "ud2cfUj3zzk", talento: "Rodrigo Rabello" },
      { youtubeId: "skn_frmGPg4", talento: "Rodrigo Rabello" },
      { youtubeId: "pipzmvZqiuU", talento: "Julia Nogueira" },
      { youtubeId: "mGz7jWVNDqw", talento: "Julia Nogueira" },
      { youtubeId: "QBQx_zq-m6w", talento: "Julia Nogueira" },
      { youtubeId: "13_ulJahCIA", talento: "Rodrigo Rabello" },
      { youtubeId: "6NqxW-978Y4", talento: "Rodrigo Rabello" },
      { youtubeId: "KnAVcVZXizM", talento: "Gabriel Peregrino" },
      { youtubeId: "3ZK9KNnVUuE", talento: "Karol Alves" },
      { youtubeId: "udU_zSYwp38", talento: "Gabriel Peregrino" },
      { youtubeId: "Wv1lnqe9b94", talento: "Karol Alves" },
      { youtubeId: "KkDAblY2_qM", talento: "Karol Alves" },
      { youtubeId: "Pa63ewjV_Ig", talento: "Gabriel Peregrino" },
      { youtubeId: "VJFGHtAWCWQ", talento: "Karol Alves" },
      { youtubeId: "58ygYoOz_y4", talento: "Gabriel Peregrino" },
      { youtubeId: "PfB7avwrrAs", talento: "Ismael Gotthardi" },
      { youtubeId: "P8DqRIRCrPE", talento: "Júlia Horta" },
      { youtubeId: "ga8O04wMf40", talento: "Ismael Gotthardi" },
      { youtubeId: "VcvxRWe8mkI", talento: "Júlia Horta" },
      { youtubeId: "4vFmVzr2fyM", talento: "Ismael Gotthardi" },
      { youtubeId: "KfAy2GJmw0I", talento: "Ismael Gotthardi" },
      { youtubeId: "69XENhu2ZLQ", talento: "Júlia Horta" },
      { youtubeId: "BVxlxR_CRKc", talento: "Júlia Horta" },
      { youtubeId: "JbdzrKKP6Qw", talento: "Lara Gay" },
      { youtubeId: "bM1w0WL-N4I", direcao: true, talento: "Lara Gay" },
      { youtubeId: "oOh-g3OiCWo", talento: "Lara Gay" },
      { youtubeId: "yypqTjCPpfs", direcao: true, talento: "Lara Gay" },
      { youtubeId: "DWEWlJZtEUY", talento: "Clara Giffoni" },
      { arquivo: "86a7ce7y8", talento: "Júlia Pinheiro Pinto" },
      { arquivo: "86ab5u99n", talento: "Quéren Hapuque" },
      { arquivo: "86a9t5h90", talento: "Loretta Martins" },
      { arquivo: "86ab5u9ae", talento: "Quéren Hapuque" },
      { arquivo: "86a8wfmdx", direcao: true, talento: "Frederico Volkmann" },
      { arquivo: "86a9t5h9u", talento: "Loretta Martins" },
      { arquivo: "86ab5u9bw", talento: "Quéren Hapuque" },
      { arquivo: "86a7ce7zt", talento: "Júlia Pinheiro Pinto" },
      { arquivo: "86a9t5hb1", talento: "Loretta Martins" },
      { arquivo: "86ab5u9cp", talento: "Quéren Hapuque" },
      { arquivo: "86a7ce812", talento: "Júlia Pinheiro Pinto" },
      { arquivo: "86a7ce81t", talento: "Júlia Pinheiro Pinto" }
    ],
    galeria: []
  },
  {
    id: 22,
    nome: "Bradesco",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025 - 2026",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas digitais do Bradesco em plataforma TikTok.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Bradesco",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025 - 2026"
    },
    videos: [
      { youtubeId: "M17yhOXbkcU", talento: "Pedro Zurawski" },
      { youtubeId: "I1PYDVfc2A4", talento: "Pedro Zurawski" },
      { youtubeId: "DDXT9lkQUK4", talento: "Pedro Zurawski" },
      { youtubeId: "1NCpqO2JDYA", talento: "Pedro Zurawski" },
      { youtubeId: "xiM6_X6yALw", direcao: true, talento: "Jorge Hissa" },
      { youtubeId: "EJCbUlPcEsw", direcao: true, talento: "Jorge Hissa" },
      { youtubeId: "R_eMeHFFFVM", direcao: true, talento: "Jorge Hissa" },
      { youtubeId: "UdgJsE0Lyu0", direcao: true, talento: "Pedro Ruivo" },
      { youtubeId: "2t6zKJiidyo", direcao: true, talento: "Jorge Hissa" },
      { youtubeId: "7F-XTs7O2VE", direcao: true, talento: "Pedro Ruivo" },
      { youtubeId: "SDL5JRfZU9o", direcao: true, talento: "Pedro Ruivo" },
      { arquivo: "86acdj8xt", direcao: true, talento: "Pedro Ruivo" }
    ],
    galeria: []
  },
  {
    id: 23,
    nome: "Netshoes",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025",
    videoId: "",
    descricao: "Filmagem de conteúdo para TikTok da Netshoes com diversos talentos e creators.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Netshoes",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "euSotih5hqs", direcao: true, talento: "Adam Pereira" },
      { youtubeId: "UOhP1uIfD3k", direcao: true, talento: "Lívia Lima" },
      { youtubeId: "7zsuUDj6fws", talento: "Mariana Braga" },
      { youtubeId: "TKbhu1ePwgA", talento: "Mariana Braga" },
      { youtubeId: "ph6-fETnA7g", talento: "Mariana Braga" },
      { youtubeId: "VX3XeDdLe4A", talento: "Mariana Braga" },
      { youtubeId: "2v7iO26xlTA", direcao: true, talento: "Ana Claudia Padilha" },
      { youtubeId: "ZkgDj_WIA8Y", direcao: true, talento: "Ana Claudia Padilha" },
      { youtubeId: "I5QmoGohwPI", direcao: true, talento: "Ana Claudia Padilha" },
      { youtubeId: "pI1O5y1Mxps", direcao: true, talento: "Ana Claudia Padilha" },
      { youtubeId: "5rYCACBOAYY", talento: "Frederico Volkmann" },
      { youtubeId: "vC3ObmufVpo", talento: "Frederico Volkmann" },
      { youtubeId: "uH4KK0HTjHI", talento: "Frederico Volkmann" },
      { youtubeId: "I3OYnOGyxJs", talento: "Frederico Volkmann" },
      { arquivo: "86a77r04w", talento: "Adam Pereira" },
      { arquivo: "86a77qzw5", talento: "Adam Pereira" },
      { arquivo: "86a77qzkf", talento: "Adam Pereira" }
    ],
    galeria: []
  },
  {
    id: 24,
    nome: "LG",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da LG em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "LG",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "6HhYfAefd88", direcao: true, talento: "Karol Alves" },
      { youtubeId: "l5PiIUoa8Is", talento: "Clara Giffoni" },
      { youtubeId: "otPsDTAN-iM", direcao: true, talento: "Karol Alves" },
      { youtubeId: "36jEg7uyN4g", direcao: true, talento: "Karol Alves" },
      { youtubeId: "topA6s23vLk", direcao: true, talento: "Karol Alves" },
      { arquivo: "86a7fzxaz", talento: "Adam Pereira" },
      { arquivo: "86a7g02zg", talento: "Adam Pereira" },
      { arquivo: "86a7g05rq", talento: "Adam Pereira" },
      { arquivo: "86a7g068z", talento: "Adam Pereira" }
    ],
    galeria: []
  },
  {
    id: 25,
    nome: "Uber",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Conteúdo audiovisual para campanhas digitais da Uber em TikTok.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Uber",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "ZT8eawnV8p4", talento: "Juliana Da Silva" },
      { youtubeId: "P6SkAXCI41g", talento: "Juliana Da Silva" },
      { youtubeId: "zTDNCe8lSjs", talento: "Quéren Hapuque" },
      { youtubeId: "Y7AiWpRCHcA", talento: "Quéren Hapuque" },
      { youtubeId: "MvX5EXOkXqg", talento: "Quéren Hapuque" },
      { youtubeId: "ntZ5FZcphzM", talento: "Quéren Hapuque" }
    ],
    galeria: []
  },
  {
    id: 26,
    nome: "Carolina Herrera",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025 - 2026",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para a marca Carolina Herrera em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Carolina Herrera",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025 - 2026"
    },
    videos: [
      { youtubeId: "S0j8u7mk5m0", talento: "Khiara" },
      { youtubeId: "qLu3vudI7As", talento: "Drico Alves" },
      { youtubeId: "7ASm4zJXidk", direcao: true, talento: "Diogo Malta" },
      { youtubeId: "cF1syOFPE7M", direcao: true, talento: "Diogo Malta" },
      { youtubeId: "Xwdx-OOk_0U", talento: "Day Mesquita" }
    ],
    galeria: []
  },
  {
    id: 27,
    nome: "Nestlé",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025 - 2026",
    videoId: "",
    descricao: "Produção de conteúdo para campanhas da Nestlé em plataformas de redes sociais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Nestlé",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais / Exibido no Cinema",
      "Ano": "2025 - 2026"
    },
    videos: [
      { youtubeId: "RQiKHx6hAmI", talento: "Lucas Leal Souza", submarca: "Kit Kat" },
      { youtubeId: "zJKsB2zMy58", talento: "Lucas Leal Souza", submarca: "Kit Kat" },
      { youtubeId: "bAM16jswkMg", talento: "Lucas Leal Souza", submarca: "Kit Kat" },
      { youtubeId: "K9r_trZzBJ8", direcao: true, talento: "Alessandro Cerqueira", submarca: "Kit Kat" },
      { youtubeId: "YG6fXxkGmdM", direcao: true, talento: "Alessandro Cerqueira", submarca: "Kit Kat" },
      { youtubeId: "Zyl1AMK-wHs", talento: "Tati Infante", submarca: "Nutren" },
      { youtubeId: "6HoHOCyhWf4", talento: "Tati Infante", submarca: "Nutren" },
      { youtubeId: "Q1hbdDCajbs", direcao: true, talento: "Kim Lemos Vieira", submarca: "Nescau" },
      { youtubeId: "x8BGqs7Hpgg", direcao: true, talento: "Kim Lemos Vieira", submarca: "Nescau" },
      { youtubeId: "-_5TT177-i0", direcao: true, talento: "Sara Watanabe", submarca: "Nescau" },
      { youtubeId: "X8KblkSc3r0", direcao: true, talento: "Sara Watanabe", submarca: "Nescau" }
    ],
    galeria: []
  },
  {
    id: 28,
    nome: "Philips",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025",
    videoId: "",
    descricao: "Conteúdo audiovisual para campanhas digitais da Philips em TikTok.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Philips",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "TMiHks55BgA", direcao: true, talento: "Luiza Veloso" },
      { youtubeId: "OdCiyIQH-rE", direcao: true, talento: "Luiza Veloso" },
      { youtubeId: "rtLXU60r4Qc", talento: "Rodrigo Rabello" },
      { youtubeId: "8PUTeD8Aj5U", talento: "Rodrigo Rabello" },
      { arquivo: "86a6b0nxc", talento: "Rod Gomes" },
      { arquivo: "86a6b12p5", talento: "Larissa Venturini" },
      { arquivo: "86a6b12qb", talento: "Larissa Venturini" }
    ],
    galeria: []
  },
  {
    id: 29,
    nome: "Intimus",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Intimus - Creative Incubator em TikTok.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Intimus",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Creative Incubator",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "Xn5h4xDTY6g", direcao: true, talento: "Maria Luíza Kropotoff" },
      { youtubeId: "tL6MSoLIWPs", direcao: true, talento: "Maria Luíza Kropotoff" }
    ],
    galeria: []
  },
  {
    id: 30,
    nome: "Domino's",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Domino's em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Domino's",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "o0mx1oSki2k", talento: "Jorge Hissa" },
      { youtubeId: "pNVspyGAHms", talento: "Jorge Hissa" },
      { youtubeId: "Pe50lqGN3zw", talento: "Jorge Hissa" },
      { youtubeId: "TqrsjTIEqhY", talento: "Jorge Hissa" },
      { youtubeId: "7C1QEG2m29k", talento: "Jorge Hissa" },
      { youtubeId: "NgqudglKjYY", talento: "Jorge Hissa" },
      { youtubeId: "7XygUZFTdI8", talento: "Jorge Hissa" },
      { youtubeId: "jmZ7Uab2hpY", talento: "Jorge Hissa" }
    ],
    galeria: []
  },
  {
    id: 31,
    nome: "Serasa",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Serasa em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Serasa",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "FK1GiTPrnt4", talento: "Raphael Monteiro" },
      { youtubeId: "rprRW3ReCoo", talento: "Raphael Monteiro" },
      { youtubeId: "1-VmKHjpzfs", talento: "Raphael Monteiro" },
      { youtubeId: "iBLVYhc1lNQ", talento: "Raphael Monteiro" },
      { youtubeId: "LJs7g6_08vs", talento: "Débora Melo" },
      { youtubeId: "9xypUfGo5nE", talento: "Débora Melo" },
      { youtubeId: "cfWFu7zlyFQ", talento: "Débora Melo" },
      { youtubeId: "ISe7rscHKVw", talento: "Débora Melo" },
      { youtubeId: "aJYINzKnweI", talento: "Quéren Hapuque" },
      { youtubeId: "gbVcmDSMZ90", talento: "Quéren Hapuque" },
      { youtubeId: "Tu1D2ugM_mA", talento: "Quéren Hapuque" },
      { youtubeId: "uqw2XmN7Vjw", talento: "Quéren Hapuque" }
    ],
    galeria: []
  },
  {
    id: 32,
    nome: "Movida",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025 - 2026",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Movida em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Movida",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025 - 2026"
    },
    videos: [
      { youtubeId: "3yGiT5qdrys", talento: "Marcelo Klein" },
      { youtubeId: "JsT9oAogP4o", talento: "Marcelo Klein" },
      { youtubeId: "CD0-WI3Cl6Q", talento: "Marcelo Klein" },
      { youtubeId: "IxfzC-BVmVA", talento: "Clara Giffoni" },
      { youtubeId: "cdVMwx2pjwQ", talento: "Clara Giffoni" },
      { youtubeId: "fjBwFzbjzgw", talento: "Marcelo Klein" },
      { youtubeId: "1vJz6i2Oysw", talento: "Clara Giffoni" },
      { youtubeId: "8zVNOrVPzZs", talento: "Clara Giffoni" },
      { arquivo: "17tw8yvgvcr", direcao: true, talento: "Renan Teiva" },
      { arquivo: "17tw8yvgvct", direcao: true, talento: "Renan Teiva" }
    ],
    galeria: []
  },
  {
    id: 33,
    nome: "KaBuM!",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas do KaBuM! em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "KaBuM!",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "49QCUcSAKuA", talento: "Lara Gay" },
      { youtubeId: "Y6SqHlpv3RM", talento: "Lara Gay" },
      { youtubeId: "MURgCVfDNbg", talento: "Lara Gay" },
      { youtubeId: "l_NFuiXX8Hs", talento: "Lara Gay" },
      { arquivo: "86aarcky1", talento: "Yago Capita" }
    ],
    galeria: []
  },
  {
    id: 34,
    nome: "Neo Energia",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Neo Energia em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Neo Energia",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "HrIE4gV11jA", talento: "Ismael Gotthardi" },
      { youtubeId: "53jQhy1RTXA", talento: "Ismael Gotthardi" },
      { youtubeId: "RQUdYKJSFD4", talento: "Ismael Gotthardi" },
      { youtubeId: "TGVVJxBPTHQ", talento: "Ismael Gotthardi" },
      { youtubeId: "U79hizyMLaM", talento: "Júlia Horta" },
      { youtubeId: "4x6q0joaIvc", talento: "Júlia Horta" },
      { youtubeId: "PVuKOKW0TMw", talento: "Júlia Horta" },
      { youtubeId: "bL1QKnbPACg", talento: "Júlia Horta" },
      { youtubeId: "2JwwXfYXo4k", talento: "Hannah Beatriz" },
      { youtubeId: "p6FXXTSpL0E", talento: "Hannah Beatriz" },
      { arquivo: "86a9amqrx", talento: "Hannah Beatriz" },
      { arquivo: "86a9amquv", talento: "Hannah Beatriz" }
    ],
    galeria: []
  },
  {
    id: 35,
    nome: "Claro",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Claro em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Claro",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "WQKvY6xmOhs", talento: "Nalu Moura" },
      { youtubeId: "RzaWv1-lxQ0", talento: "Vinicius Scribel" },
      { youtubeId: "Hl5U6xSQ-o0", talento: "Vinicius Scribel" },
      { youtubeId: "TNwbZRTjOZI", talento: "Vinicius Scribel" },
      { youtubeId: "OTFYJYOT2Uo", talento: "Vinicius Scribel" },
      { arquivo: "86a98afnm", talento: "Nalu Moura" }
    ],
    galeria: []
  },
  {
    id: 36,
    nome: "Vans",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Vans em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Vans",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "GMGoiJaMvo4", talento: "Jasmim Avelino" },
      { youtubeId: "UMCTBg0Aog0", talento: "Jasmim Avelino" },
      { youtubeId: "HoHtVzNKMMY", talento: "Jasmim Avelino" },
      { youtubeId: "IV1yjTzWiUI", talento: "Jasmim Avelino" }
    ],
    galeria: []
  },
  {
    id: 37,
    nome: "Bet Nacional",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Bet Nacional em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Bet Nacional",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "V1j8_wTIHJM", talento: "Wesley Jesus" },
      { youtubeId: "BBOBwlA6fF0", talento: "Wesley Jesus" }
    ],
    galeria: []
  },
  {
    id: 38,
    nome: "Bravecto",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Bravecto em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Bravecto",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "lH-SgFOGpJY", talento: "Cachorro - Yago" },
      { youtubeId: "8DOQ9eNbuGU", talento: "Ígor Arvelos" },
      { youtubeId: "iXMJt6yicoE", talento: "Whisky - Yago" },
      { youtubeId: "DrcgiaJ2K6o", talento: "Loretta Martins" },
      { youtubeId: "L9DDlLiVsqc", talento: "Loretta Martins" },
      { youtubeId: "vR6PoRlKxO4", talento: "Jorge Hissa" },
      { youtubeId: "7s8ah4HarJI", talento: "Cachorro - Yago" },
      { youtubeId: "rvWxO415PTw", talento: "Cachorro - Yago" },
      { youtubeId: "P0qRbPVlkcY", talento: "Loretta Martins" },
      { youtubeId: "y_DVjSTJGkA", talento: "Loretta Martins" },
      { youtubeId: "C8LcFan2gAs", talento: "Jorge Hissa" },
      { arquivo: "86abac7x2", talento: "Jorge Hissa" },
      { arquivo: "86abaccbn", talento: "Pinga" },
      { arquivo: "86abaccmr", talento: "Jorge Hissa" }
    ],
    galeria: []
  },
  {
    id: 39,
    nome: "Carrefour",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2026",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas do Carrefour em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Carrefour",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2026"
    },
    videos: [
      { youtubeId: "d8HKRjdFRY8", direcao: true, talento: "Ismael Gotthardi" },
      { youtubeId: "DWJ4yAtYNoQ", direcao: true, talento: "Ismael Gotthardi" },
      { youtubeId: "nXS3De32PSY", direcao: true, talento: "Quézia Castro" }
    ],
    galeria: []
  },
  {
    id: 69,
    nome: "Oscar 2026",
    categoria: "ia",
    categoriaLabel: "Produção com IA",
    ano: "2026",
    videoId: "",
    descricao: "E se sua equipe fosse um filme, qual seria? Ana, founder da Allfluence, apresenta sua equipe fazendo uma analogia com o tema Oscar 2026.",
    ficha: {
      "Função": "Produção com IA",
      "Marca": "Allfluence",
      "Projeto": "Oscar 2026",
      "Tipo": "Conteúdo com IA",
      "Ano": "2026"
    },
    instagram: "https://www.instagram.com/allfluence/",
    website: "https://www.allfluence.com.br/",
    videos: [
      { instagramUrl: "https://www.instagram.com/p/DVyIN0uERJL/", talento: "Oscar 2026 - Produção com IA" }
    ],
    galeria: []
  },
  {
    id: 70,
    nome: "Teste de Fluxo",
    categoria: "ia",
    categoriaLabel: "Produção com IA",
    ano: "2025",
    videoId: "",
    descricao: "Teste de fluxo usando o Nano Banana + VEO3. Projeto pessoal de experimentação com ferramentas de IA generativa para criação de vídeo.",
    ficha: {
      "Função": "Produção com IA",
      "Ferramentas": "Nano Banana + VEO3",
      "Tipo": "Projeto Pessoal",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "lg6CRRu62m8", talento: "Teste de Fluxo - Nano Banana + VEO3" }
    ],
    galeria: []
  },
  {
    id: 71,
    nome: "Dentro da Minha Cabeça",
    categoria: "ia",
    categoriaLabel: "Produção com IA",
    ano: "2025",
    videoId: "",
    descricao: "Projeto pessoal explorando ferramentas no Higgsfield",
    ficha: {
      "Função": "Produção com IA",
      "Ferramentas": "Higgsfield + Nano Banana + Flux AI",
      "Tipo": "Projeto Pessoal",
      "Ano": "2025"
    },
    videos: [
      { instagramUrl: "https://www.instagram.com/p/DVODcCbAEbY/", talento: "Dentro da Minha Cabeça - Higgsfield + Flux AI" }
    ],
    galeria: []
  },
  {
    id: 72,
    nome: "Soldiers Nutrition",
    categoria: "ia",
    categoriaLabel: "Produção com IA",
    ano: "2026",
    videoId: "",
    descricao: "Campanha de conteúdo com avatares digitais para a linha de suplementos da Soldiers Nutrition: creatina, whey, pré-treino e termogênico.",
    ficha: {
      "Função": "Produção com IA",
      "Marca": "Soldiers Nutrition",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2026"
    },
    videos: [
      { youtubeId: "CVVdJetIjVk", talento: "Creatina 1kg" },
      { youtubeId: "OuHLFkBeXoE", talento: "Creatina 1kg" },
      { youtubeId: "KZroIhBn2tE", talento: "Creatina 1kg" },
      { youtubeId: "AdFQAPLVVFo", talento: "Creatina 1kg" },
      { youtubeId: "pM1HCsq2pZw", talento: "Creatina 1kg" },
      { youtubeId: "vO0ZCGvncRI", talento: "Creatina 1kg" },
      { youtubeId: "x7UEgPPzGmc", talento: "Creatina 1kg" },
      { youtubeId: "ej84rrYAzZA", talento: "Creatina 1kg" },
      { youtubeId: "qb2jJbX8j3w", talento: "Creatina 1kg" },
      { youtubeId: "m6DhIZuCuLs", talento: "Creatina 1kg" },
      { youtubeId: "gaw6A7pmmBc", talento: "Creatina 1kg" },
      { youtubeId: "gHgW5exW-6k", talento: "Creatina 1kg" },
      { youtubeId: "2X25AaaKFuw", talento: "Creatina 1kg" },
      { youtubeId: "igqbOIAN1s4", talento: "Creatina 1kg" },
      { youtubeId: "khg29vLriUc", talento: "Creatina 1kg" },
      { youtubeId: "t7ukjsCZY6M", talento: "Creatina 1kg" },
      { youtubeId: "8yoJXviw4i4", talento: "Creatina 1kg" },
      { youtubeId: "7rRFs9geI50", talento: "Creatina 1kg" },
      { youtubeId: "fCEIr6KWItA", talento: "Creatina 1kg" },
      { youtubeId: "Ty9WguB2QLY", talento: "Creatina 1kg" },
      { youtubeId: "wNll1WXo_EY", talento: "Creatina 500g" },
      { youtubeId: "PqmGzcPrixw", talento: "Creatina 500g" },
      { youtubeId: "sd6R4k0kiBM", talento: "Creatina 500g" },
      { youtubeId: "vpKD1pOlHDc", talento: "Creatina 500g" },
      { youtubeId: "Jcpy7kJwQTM", talento: "Creatina 500g" },
      { youtubeId: "7pvCcQZsez4", talento: "Creatina 500g" },
      { youtubeId: "2KA7xwBr1D4", talento: "Creatina 500g" },
      { youtubeId: "w8m4f5H439w", talento: "Creatina 500g" },
      { youtubeId: "EYHTgYp1Umg", talento: "Creatina 500g" },
      { youtubeId: "860B_SrEhkk", talento: "Creatina 500g" },
      { youtubeId: "wjr5-3z3hpI", talento: "Creatina 500g" },
      { youtubeId: "eOt6VXZns4s", talento: "Creatina 500g" },
      { youtubeId: "BZy6jB2r5pY", talento: "Creatina 500g" },
      { youtubeId: "9mWoBI4gq9U", talento: "Creatina 500g" },
      { youtubeId: "dzj3ngFJmK0", talento: "Creatina 500g" },
      { youtubeId: "ML1ukiLzuzA", talento: "Creatina 500g" },
      { youtubeId: "_tXUJVjclUs", talento: "Creatina 500g" },
      { youtubeId: "dg09dXXLVGU", talento: "Creatina 500g" },
      { youtubeId: "6AJtMY_J2nE", talento: "Creatina 500g" },
      { youtubeId: "d46xwRo3Tjw", talento: "Creatina 500g" },
      { youtubeId: "s_vau70jTYY", talento: "Whey Primal" },
      { youtubeId: "RYT7zCn32dU", talento: "Whey Primal" },
      { youtubeId: "35LPgKD1boM", talento: "Whey Primal" },
      { youtubeId: "c-gHr8KRzyw", talento: "Whey Primal" },
      { youtubeId: "_XOpG3DeS0E", talento: "Whey Primal" },
      { youtubeId: "RKgkpnGdkOM", talento: "Whey Primal" },
      { youtubeId: "kGNkZJq9GUc", talento: "Whey Primal" },
      { youtubeId: "Qa3xcRYRV_o", talento: "Whey Primal" },
      { youtubeId: "D3ndPDIEwQ0", talento: "Whey Primal" },
      { youtubeId: "sIuPMWH3Iek", talento: "Whey Primal" },
      { youtubeId: "6KxaueKb_zc", talento: "Whey Primal" },
      { youtubeId: "S7eCNcNnqpw", talento: "Whey Primal" },
      { youtubeId: "eWCYoHhu57Y", talento: "Whey Primal" },
      { youtubeId: "i6tnNyhzK-Q", talento: "Whey Primal" },
      { youtubeId: "7S92V-YFi_Q", talento: "Whey Primal" },
      { youtubeId: "PKpjAHDR4yU", talento: "Whey Primal" },
      { youtubeId: "aoAy0_wMQGA", talento: "Whey Primal" },
      { youtubeId: "nxw8GzVxhZw", talento: "Whey Primal" },
      { youtubeId: "DhLTs4AGi-8", talento: "Whey Primal" },
      { youtubeId: "dKUhat5biSg", talento: "Whey Primal" },
      { youtubeId: "b73JXIya8cY", talento: "Pré-Treino Evolution" },
      { youtubeId: "dVpzzASuG4Y", talento: "Pré-Treino Evolution" },
      { youtubeId: "1LFe5LdlON8", talento: "Pré-Treino Evolution" },
      { youtubeId: "_0dUiLv4qbQ", talento: "Pré-Treino Evolution" },
      { youtubeId: "aaEhGNY_sQU", talento: "Pré-Treino Evolution" },
      { youtubeId: "mlVp5VuIlF0", talento: "Pré-Treino Evolution" },
      { youtubeId: "vQDcssK0ohA", talento: "Pré-Treino Evolution" },
      { youtubeId: "ElRGkVwd7ts", talento: "Pré-Treino Evolution" },
      { youtubeId: "-9l2tGe_1hs", talento: "Pré-Treino Evolution" },
      { youtubeId: "AqVWbTiCiCs", talento: "Pré-Treino Evolution" },
      { youtubeId: "48tcVAUHWQw", talento: "Pré-Treino Evolution" },
      { youtubeId: "WcIZ0SyAeZA", talento: "Pré-Treino Evolution" },
      { youtubeId: "VNMPOTf5reY", talento: "Pré-Treino Evolution" },
      { youtubeId: "hnbTssGw-Hs", talento: "Pré-Treino Evolution" },
      { youtubeId: "_QSbkxU6xVQ", talento: "Pré-Treino Evolution" },
      { youtubeId: "Rh9au-MNS-8", talento: "Pré-Treino Evolution" },
      { youtubeId: "FoHBGD6Fhok", talento: "Pré-Treino Evolution" },
      { youtubeId: "1lSjmUXBiAc", talento: "Pré-Treino Evolution" },
      { youtubeId: "VtdzPWuFX0w", talento: "Pré-Treino Evolution" },
      { youtubeId: "WuBWnN4t7to", talento: "Pré-Treino Evolution" },
      { youtubeId: "j0Eh-m6qmPg", talento: "Thermo Dark" },
      { youtubeId: "ZhV0ww47bk4", talento: "Thermo Dark" },
      { youtubeId: "6vif4bpsC1U", talento: "Thermo Dark" },
      { youtubeId: "ev8_gDjqR4g", talento: "Thermo Dark" },
      { youtubeId: "xTpNvOQOkPU", talento: "Thermo Dark" },
      { youtubeId: "nhuMdmF98zA", talento: "Thermo Dark" },
      { youtubeId: "e4Z1z0q2KDw", talento: "Thermo Dark" },
      { youtubeId: "mD25X1GMypY", talento: "Thermo Dark" },
      { youtubeId: "Y_zMlbARUG8", talento: "Thermo Dark" },
      { youtubeId: "Mbojsdmolac", talento: "Thermo Dark" },
      { youtubeId: "8kdCskFzAsk", talento: "Thermo Dark" },
      { youtubeId: "44Ewt3Ca-VE", talento: "Thermo Dark" },
      { youtubeId: "Ph6IPxIDLLw", talento: "Thermo Dark" },
      { youtubeId: "jpXsc0H4QVA", talento: "Thermo Dark" },
      { youtubeId: "_TCqHcgqZdI", talento: "Thermo Dark" },
      { youtubeId: "jRCZI9vI4TY", talento: "Thermo Dark" },
      { youtubeId: "v962tIyJ3VU", talento: "Thermo Dark" },
      { youtubeId: "jDgIq-75EvQ", talento: "Thermo Dark" },
      { youtubeId: "FdtGaoMJfq8", talento: "Thermo Dark" },
      { youtubeId: "O72nhv6J6SY", talento: "Thermo Dark" }
    ],
    galeria: []
  },
  {
    id: 41,
    nome: "Allfluence",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025 - 2026",
    videoId: "",
    descricao: "Produção de conteúdo interno e social media para a Allfluence, incluindo vídeos institucionais e de tendências com a equipe.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Allfluence",
      "Plataforma": "TikTok / Instagram",
      "Tipo": "Social Media + Institucional",
      "Período": "Fev 2025 - 2026"
    },
    instagram: "https://www.instagram.com/allfluence/",
    website: "https://www.allfluence.com.br/",
    videos: [
      { youtubeId: "1heeu4JlBrs", talento: "Yago Capita" },
      { youtubeId: "CmNwHyH0wso", talento: "Yago Capita" },
      { youtubeId: "QLF4xBQ30jo", talento: "Yago Capita" },
      { youtubeId: "fMHNZbbcQJE", talento: "Yago Capita Pedro Valério" },
      { youtubeId: "wKvkhHMKs2s", talento: "Yago Capita" },
      { youtubeId: "zlgZVZlnYys", direcao: true, talento: "Camille Ana Claudia Padilha Savylla" },
      { youtubeId: "mATBN8ULM6o", talento: "Yago Capita Camille Ana Claudia Padilha Savylla" },
      { youtubeId: "fwhdF2NlIpY", direcao: true, talento: "Camille Ana Claudia Padilha Savylla" },
      { youtubeId: "1kdog5TY15k", direcao: true, talento: "Camille Ana Claudia Padilha Savylla" },
      { youtubeId: "JKvGdRN-eeE", direcao: true, talento: "Equipe Allfluence" },
      { instagramUrl: "https://www.instagram.com/p/DVyIN0uERJL/", talento: "Oscar 2026 - Produção com IA" },
      { arquivo: "86ae0t4uk", direcao: true, talento: "Equipe Allfluence" },
      { arquivo: "86a6t2a88", talento: "Equipe Allfluence" }
    ],
    galeria: []
  },
  {
    id: 42,
    nome: "Veloe",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Veloe em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Veloe",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "mV13Vf1yRzg", talento: "Raphael Monteiro" },
      { arquivo: "86a6j4cfb", talento: "Raphael Monteiro" }
    ],
    galeria: []
  },
  {
    id: 43,
    nome: "Agibank",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Agibank em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Agibank",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "srXIpTh6Ips", talento: "Isadora Cecatto" },
      { youtubeId: "O0xg4LJcnTY", talento: "Isadora Cecatto" },
      { youtubeId: "h5ZbUewydlE", direcao: true, talento: "Isadora Cecatto" },
      { youtubeId: "EReFfZhL_r4", direcao: true, talento: "Isadora Cecatto" },
      { youtubeId: "vHKHH4UBFPg", direcao: true, talento: "Débora Melo" },
      { youtubeId: "AV3vjr8SrSI", direcao: true, talento: "Débora Melo" },
      { youtubeId: "yp5di3n_lM8", direcao: true, talento: "Débora Melo" },
      { youtubeId: "-rruV4XAFxM", direcao: true, talento: "Débora Melo" }
    ],
    galeria: []
  },
  {
    id: 44,
    nome: "Livelo",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Livelo em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Livelo",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "XIu7SO5hxZo", talento: "Quéren Hapuque" },
      { youtubeId: "lSF5HQzfglE", talento: "Quéren Hapuque" },
      { youtubeId: "-V-9LwVRXpo", talento: "Quéren Hapuque" },
      { youtubeId: "5KDSlaL1t_w", talento: "Quéren Hapuque" },
      { youtubeId: "lZBe8nEN6hk", talento: "Quéren Hapuque" },
      { youtubeId: "v-7Jdnsf1tg", talento: "Quéren Hapuque" },
      { youtubeId: "RENf_JTMZ5A", talento: "Quéren Hapuque" },
      { youtubeId: "IptEabWDjW0", talento: "Quéren Hapuque" },
      { youtubeId: "BUz4VewUxJ0", talento: "Quéren Hapuque" },
      { youtubeId: "wsDZVmBUrNo", talento: "Letícia Pedro" },
      { arquivo: "86ac6vvcq", talento: "Wesley Oliboni" }
    ],
    galeria: []
  },
  {
    id: 45,
    nome: "Baby Sec",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Baby Sec em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Baby Sec",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "9BZS3t242m0", talento: "Gabriel Peregrino" },
      { youtubeId: "jP0vGWfg3Vc", direcao: true, talento: "Gabriel Peregrino" },
      { youtubeId: "J58_VMwT7E4", direcao: true, talento: "Gabriel Peregrino" },
      { youtubeId: "Km8Mw4ew1sE", direcao: true, talento: "Gabriel Peregrino" }
    ],
    galeria: []
  },
  {
    id: 46,
    nome: "GA.MA",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da GA.MA em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "GA.MA",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "OFMijRGWQcw", direcao: true, talento: "Larissa Venturini" },
      { youtubeId: "G_ggKHUkqJ8", direcao: true, talento: "Larissa Venturini" },
      { youtubeId: "TFU6R7oTlUQ", direcao: true, talento: "Larissa Venturini" },
      { youtubeId: "pJfBXKSByCc", direcao: true, talento: "Larissa Venturini" },
      { arquivo: "86a88erpq", talento: "Clara Giffoni" },
      { arquivo: "86a88erq4", talento: "Clara Giffoni" },
      { arquivo: "86a88erqk", talento: "Clara Giffoni" }
    ],
    galeria: []
  },
  {
    id: 47,
    nome: "Bullsbet",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Bullsbet em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Bullsbet",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "H2tWDso6ScE", direcao: true, talento: "Antônio Bastos" },
      { youtubeId: "MvwBEtwZ6XM", direcao: true, talento: "Antônio Bastos" },
      { youtubeId: "nLsCifRsfVA", direcao: true, talento: "Antônio Bastos" },
      { youtubeId: "TRxWckgUgwU", direcao: true, talento: "Antônio Bastos" }
    ],
    galeria: []
  },
  {
    id: 48,
    nome: "Faculdade Estácio",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Faculdade Estácio em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Faculdade Estácio",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "ein__DWHnh0", direcao: true, talento: "Larissa Travassos" },
      { youtubeId: "3wWNUjj6ELI", direcao: true, talento: "Larissa Travassos" },
      { youtubeId: "jxHghz1u2OI", direcao: true, talento: "João Mendes" },
      { youtubeId: "kRs4zbA0B-U", direcao: true, talento: "Larissa Travassos" },
      { youtubeId: "m7DLJqcJecU", direcao: true, talento: "João Mendes" },
      { youtubeId: "zcFKV5W4YgE", direcao: true, talento: "João Mendes" },
      { youtubeId: "2MHPFeMDlHo", talento: "Larissa Travassos" },
      { youtubeId: "C8fOvcxr_7E", direcao: true, talento: "João Mendes" },
      { youtubeId: "4VjXFp7PK4c", talento: "Mariana Braga" },
      { youtubeId: "TqXiHSydBEw", talento: "Mariana Braga" },
      { youtubeId: "aQjrIn8v7gI", talento: "Mariana Braga" },
      { youtubeId: "cz2A4uSbQOI", talento: "Rodrigo Rabello" },
      { youtubeId: "Y4yW1to3re8", talento: "Rodrigo Rabello" },
      { youtubeId: "FBE1MW1hyvg", talento: "Rodrigo Rabello" },
      { youtubeId: "ZuonxxzGqcE", talento: "Rodrigo Rabello" },
      { youtubeId: "UBiPwU0Kkzw", talento: "Mariana Braga" },
      { youtubeId: "zPrMXgucQFU", talento: "Larissa Travassos" },
      { youtubeId: "Sx-Rylazlh4", talento: "Larissa Travassos" },
      { youtubeId: "ii1zsUCsKaw", talento: "Fernanda Penna" },
      { youtubeId: "-TQwyN3Eg6E", talento: "Fernanda Penna" },
      { youtubeId: "-HkT1-b3EjM", talento: "Larissa Travassos" },
      { youtubeId: "mxX3cv0Dqj0", talento: "Larissa Travassos" },
      { youtubeId: "-Eclfq86EGo", talento: "Fernanda Penna" },
      { youtubeId: "L4Kli6X2Mis", talento: "Fernanda Penna" }
    ],
    galeria: []
  },
  {
    id: 49,
    nome: "Reals Bet",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Reals Bet em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Reals Bet",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "daS4IjfpigA", direcao: true, talento: "Pablo Sant'Anna" },
      { youtubeId: "SB9TvZa4G-A", direcao: true, talento: "Pablo Sant'Anna" },
      { youtubeId: "l5rExGkiRTo", direcao: true, talento: "Pablo Sant'Anna" },
      { youtubeId: "4YAsshDgYrE", direcao: true, talento: "Pablo Sant'Anna" }
    ],
    galeria: []
  },
  {
    id: 50,
    nome: "Sorriso",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Sorriso em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Sorriso",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "2k59DKam2Ak", talento: "Khiara" },
      { youtubeId: "75A3rMytAQE", talento: "Khiara" }
    ],
    galeria: []
  },
  {
    id: 51,
    nome: "Tramontina",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Tramontina em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Tramontina",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "9cN0JeeCHgc", talento: "Tati Infante" },
      { youtubeId: "RMPKvAVqwJ8", talento: "Tati Infante" }
    ],
    galeria: []
  },
  {
    id: 52,
    nome: "Softys Kitchen",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Softys Kitchen em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Softys Kitchen",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "kt4bPfBPMYw", talento: "Ígor Arvelos" },
      { youtubeId: "SifzvaTS70Y", talento: "Ígor Arvelos" },
      { youtubeId: "1PnTyixd9VM", talento: "Letícia Machado" },
      { youtubeId: "B_2bS-q02n8", talento: "Ígor Arvelos" },
      { youtubeId: "Nj75nnQPwtE", talento: "Letícia Machado" },
      { youtubeId: "lx8l6P-GmEI", talento: "Letícia Machado" },
      { youtubeId: "nqgNfNBQ4mc", talento: "Ígor Arvelos" },
      { youtubeId: "lyrgIE4SHbM", talento: "Letícia Machado" }
    ],
    galeria: []
  },
  {
    id: 53,
    nome: "Aiqfome",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Aiqfome em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Aiqfome",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "yDwK_0ma93s", talento: "Yago Capita" },
      { youtubeId: "NDl-BKL_jQA", talento: "Yago Capita" },
      { youtubeId: "jJlTNW5L8r8", talento: "Yago Capita" },
      { youtubeId: "iTBwPlIWLwo", talento: "Yago Capita" }
    ],
    galeria: []
  },
  {
    id: 54,
    nome: "Philco Britânia",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Philco Britânia em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Philco Britânia",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { youtubeId: "ozhdJtYqrTs", talento: "Khiara" }
    ],
    galeria: []
  },
  {
    id: 55,
    nome: "Mycon",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2026",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Mycon em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Mycon",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2026"
    },
    videos: [
      { youtubeId: "KArk5ZJES3A", direcao: true, talento: "Adam Pereira" },
      { youtubeId: "dYoqcyU082E", direcao: true, talento: "Malu Medina" },
      { youtubeId: "49Wu2PZjiTY", direcao: true, talento: "Adam Pereira" },
      { youtubeId: "x7xXZs3LeEw", direcao: true, talento: "Malu Medina" },
      { youtubeId: "gQvE6zuFLR4", direcao: true, talento: "Adam Pereira" },
      { youtubeId: "MGnkhl2Dx84", direcao: true, talento: "Malu Medina" },
      { youtubeId: "4swS2g9mh80", direcao: true, talento: "Malu Medina" },
      { youtubeId: "tdXXqQLKeCA", direcao: true, talento: "Adam Pereira" }
    ],
    galeria: []
  },
  {
    id: 56,
    nome: "Atacadão",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2026",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Atacadão em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Atacadão",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2026"
    },
    videos: [
      { youtubeId: "-2EXpu6Y_RM", direcao: true, talento: "Quézia Castro" }
    ],
    galeria: []
  },
  {
    id: 57,
    nome: "Cassino.Bet",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Cassino.Bet em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Cassino.Bet",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    instagram: "https://www.instagram.com/cassino.bet.br/",
    website: "https://cassino.bet.br/",
    videos: [
      { youtubeId: "thP2xd7T1ok", talento: "João Victor" },
      { youtubeId: "XNKlYL9lKBA", talento: "João Victor" }
    ],
    galeria: []
  },
  {
    id: 73,
    nome: "7Games",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da 7Games em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "7Games",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { arquivo: "86a6weje0", talento: "Loretta Martins" },
      { arquivo: "86a6wejb0", talento: "Loretta Martins" }
    ],
    galeria: []
  },
  {
    id: 74,
    nome: "Adobe",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Adobe em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Adobe",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { arquivo: "86a8yb488", talento: "Clara Giffoni" },
      { arquivo: "86a8yb49w", talento: "Clara Giffoni" },
      { arquivo: "86a8yb4b9", talento: "Clara Giffoni" }
    ],
    galeria: []
  },
  {
    id: 75,
    nome: "Alfa Bet",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Alfa Bet em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Alfa Bet",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { arquivo: "86a7b6a8j", talento: "Raphael Monteiro" },
      { arquivo: "86a7b6a9b", talento: "Raphael Monteiro" },
      { arquivo: "86a7b6aa3", talento: "Raphael Monteiro" },
      { arquivo: "86a7b6abg", talento: "Raphael Monteiro" }
    ],
    galeria: []
  },
  {
    id: 76,
    nome: "Banco BMG",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas do Banco BMG em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Banco BMG",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { arquivo: "86a788rvp", talento: "Pablo Sant'Anna" },
      { arquivo: "86a788rnm", talento: "Pablo Sant'Anna" },
      { arquivo: "86a788rjb", talento: "Pablo Sant'Anna" },
      { arquivo: "86a788re5", talento: "Pablo Sant'Anna" }
    ],
    galeria: []
  },
  {
    id: 77,
    nome: "Betão",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas do Betão em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Betão",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { arquivo: "86a6wejqd", talento: "Adam Pereira" },
      { arquivo: "86a6wejjm", talento: "Adam Pereira" },
      { arquivo: "86a6wejf4", talento: "Adam Pereira" }
    ],
    galeria: []
  },
  {
    id: 78,
    nome: "Câmara do Rio",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2026",
    videoId: "",
    descricao: 'Direção e filmagem da campanha "Se faz bem pro Rio, a Câmara aprova", da Câmara Municipal do Rio de Janeiro.',
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Câmara Municipal do Rio de Janeiro",
      "Plataforma": "Redes Sociais",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2026"
    },
    videos: [
      { arquivo: "86abqw7tj", horizontal: true, direcao: true },
      { arquivo: "86abqw7ty", horizontal: true, direcao: true },
      { arquivo: "86abqw7up", horizontal: true, direcao: true },
      { arquivo: "86abqw7v6", horizontal: true, direcao: true }
    ],
    galeria: []
  },
  {
    id: 80,
    nome: "Mantecorp Skincare",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Mantecorp Skincare, marca da Hypera Pharma, em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Mantecorp Skincare (Hypera Pharma)",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { arquivo: "86a8pf26p-choco", talento: "Nalu Moura" },
      { arquivo: "86a8pf26p-selection", talento: "Nalu Moura" },
      { arquivo: "86a8pf26p-berry", talento: "Nalu Moura" },
      { arquivo: "86a8pf27t", talento: "Letícia Pedro" },
      { arquivo: "86a8pf28n", talento: "Letícia Pedro" },
      { arquivo: "86a8pf29g", talento: "Nalu Moura" }
    ],
    galeria: []
  },
  {
    id: 81,
    nome: "Ibmec",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas do Ibmec em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Ibmec",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { arquivo: "86a7wgtxn", talento: "Julia Nogueira" },
      { arquivo: "86a7wgty4", talento: "Julia Nogueira" },
      { arquivo: "86a7wgtyf", talento: "Julia Nogueira" },
      { arquivo: "86a7wgtyu", talento: "Julia Nogueira" }
    ],
    galeria: []
  },
  {
    id: 82,
    nome: "Idomed",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas do Idomed em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Idomed",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { arquivo: "86a7vac9c", talento: "Lívia Lima" },
      { arquivo: "86a7vac9f", talento: "Lívia Lima" },
      { arquivo: "86a7vac9g", talento: "Lívia Lima" },
      { arquivo: "86a7vac9j", talento: "Lívia Lima" }
    ],
    galeria: []
  },
  {
    id: 83,
    nome: "Koin",
    categoria: "video",
    categoriaLabel: "Filmmaker + Direção",
    ano: "2026",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Koin em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker + Direção",
      "Marca": "Koin",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2026"
    },
    videos: [
      { arquivo: "17tw8yvjnfw", direcao: true, talento: "Vinícius Januário" },
      { arquivo: "17tw8yvjnfz", direcao: true, talento: "Vinícius Januário" }
    ],
    galeria: []
  },
  {
    id: 84,
    nome: "Strepsils",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas de Strepsils em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Strepsils",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { arquivo: "86a7vac9p", talento: "Vitória Rodrigues" },
      { arquivo: "86a7vaca1", talento: "Vitória Rodrigues" },
      { arquivo: "86a7vacaa", talento: "Vitória Rodrigues" },
      { arquivo: "86a7vacad", talento: "Vitória Rodrigues" }
    ],
    galeria: []
  },
  {
    id: 85,
    nome: "Wyden",
    categoria: "video",
    categoriaLabel: "Filmmaker",
    ano: "2025",
    videoId: "",
    descricao: "Produção de conteúdo audiovisual para campanhas da Wyden em plataformas digitais.",
    ficha: {
      "Função": "Filmmaker",
      "Marca": "Wyden",
      "Plataforma": "TikTok",
      "Agência": "Allfluence",
      "Tipo": "Conteúdo para Redes Sociais",
      "Ano": "2025"
    },
    videos: [
      { arquivo: "86a98af5j", talento: "Frederico Volkmann" },
      { arquivo: "86a98af76", talento: "Frederico Volkmann" },
      { arquivo: "86a98afd4", talento: "Frederico Volkmann" },
      { arquivo: "86a98affx", talento: "Frederico Volkmann" }
    ],
    galeria: []
  }
];

// ----------------------------------------
// JS loaded flag (for .reveal CSS fallback)
// ----------------------------------------
document.documentElement.classList.add('js-loaded');

// ----------------------------------------
// Utility: escape HTML to prevent XSS
// ----------------------------------------
function escapeHTML(str) {
  if (str == null) return '';
  const div = document.createElement('div');
  div.textContent = String(str);
  return div.innerHTML;
}

function sanitizeURL(url) {
  if (!url) return '';
  try {
    const u = new URL(url, window.location.origin);
    if (['https:', 'http:'].includes(u.protocol)) return url;
    if (url.startsWith('assets/')) return url;
    return '';
  } catch { return ''; }
}

// ----------------------------------------
// Logo fallback (moved from inline onerror)
// ----------------------------------------
document.querySelectorAll('.marcas__logo').forEach(img => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const fallback = img.nextElementSibling;
    if (fallback) fallback.style.display = 'flex';
  });
});

// ----------------------------------------
// Lazy load contato background video
// ----------------------------------------
const contatoBgVideo = document.getElementById('contatoBgVideo');
// Mesmo critério do vídeo global do topo (que usa media="(min-width: 768px)" no
// <source>): abaixo disso fica só o poster. Antes este vídeo baixava ~900KB no
// celular enquanto o outro era poupado.
function deveCarregarVideoDeFundo() {
  if (window.matchMedia('(max-width: 767px)').matches) return false;
  const conexao = navigator.connection;
  if (conexao && conexao.saveData) return false;
  return true;
}
if (contatoBgVideo && deveCarregarVideoDeFundo()) {
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const source = document.createElement('source');
        source.src = 'assets/bg-contato-compressed.mp4';
        source.type = 'video/mp4';
        contatoBgVideo.appendChild(source);
        contatoBgVideo.load();
        contatoBgVideo.play().catch(() => {});
        videoObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '200px' });
  videoObserver.observe(contatoBgVideo);
}

// ----------------------------------------
// Header scroll (throttled with rAF)
// ----------------------------------------
const header = document.getElementById('header');
let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    requestAnimationFrame(() => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 80);
      scrollTicking = false;
    });
    scrollTicking = true;
  }
}, { passive: true });

// ----------------------------------------
// Fullscreen nav overlay
// ----------------------------------------
const sideMenu = document.getElementById('sideMenu');
const navOverlay = document.getElementById('navOverlay');
const burgerBtn = document.getElementById('burgerBtn');

// Ambos os gatilhos (burger no mobile, rótulo lateral no desktop) controlam o
// mesmo overlay, então os dois precisam refletir o estado para leitores de tela.
function setNavState(isOpen) {
  navOverlay.classList.toggle('active', isOpen);
  burgerBtn.classList.toggle('active', isOpen);
  document.body.classList.toggle('nav-open', isOpen);
  navOverlay.setAttribute('aria-hidden', String(!isOpen));
  [burgerBtn, sideMenu].forEach(btn => {
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
  });
  // O rótulo lateral é o gatilho do desktop; deixá-lo escrito "MENU" com o
  // overlay aberto escondia o único jeito de fechar (o burger some acima de 768px).
  sideMenu.textContent = isOpen ? 'FECHAR' : 'MENU';
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function toggleNav() {
  setNavState(!navOverlay.classList.contains('active'));
}

function closeNav() {
  // O overlay vira visibility:hidden ao fechar; se o foco estivesse dentro dele
  // (num dos links, por exemplo) ele cairia no body e o teclado perderia o lugar.
  const focoDentro = navOverlay.contains(document.activeElement);
  setNavState(false);
  if (focoDentro) {
    const gatilho = burgerBtn.offsetParent !== null ? burgerBtn : sideMenu;
    gatilho.focus({ preventScroll: true });
  }
}

sideMenu.addEventListener('click', toggleNav);
burgerBtn.addEventListener('click', toggleNav);

// Sem estas duas saídas o overlay vira uma armadilha: ele cobre a tela inteira
// e não tem botão de fechar próprio.
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navOverlay.classList.contains('active')) closeNav();
});
navOverlay.addEventListener('click', e => {
  if (!e.target.closest('.nav-overlay__link')) closeNav();
});

navOverlay.querySelectorAll('.nav-overlay__link').forEach(link => {
  link.addEventListener('click', (e) => {
    // Só as âncoras da própria página são interceptadas para rolar suave. Links
    // para outra página (servicos.html) precisam navegar: com preventDefault
    // aqui eles fechavam o menu e não saíam do lugar.
    const href = link.getAttribute('href') || '';
    if (!href.startsWith('#')) {
      closeNav();
      return;
    }
    e.preventDefault();
    closeNav();
    const target = document.querySelector(href);
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 300);
    }
  });
});

// ----------------------------------------
// Smooth scroll
// ----------------------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    if (this.closest('.nav-overlay')) return;
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ----------------------------------------
// Filtros
// ----------------------------------------
const filtros = document.querySelectorAll('.trabalhos__filtro');
const items = document.querySelectorAll('.trabalhos__item');

// Quantos projetos aparecem antes de "Carregar Mais". Compartilhado com o
// bloco de paginação lá embaixo para o anúncio bater com o que está na tela.
const PROJETOS_POR_PAGINA = 12;

let activeFilter = 'todos';
filtros.forEach(btn => {
  btn.addEventListener('click', () => {
    filtros.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    activeFilter = btn.dataset.filter;
    let visibleCount = 0;
    items.forEach(item => {
      const categories = (item.dataset.category || '').split(' ');
      const hidden = activeFilter !== 'todos' && !categories.includes(activeFilter);
      item.classList.toggle('hidden', hidden);
      if (!hidden) visibleCount++;
    });
    if (typeof announceStatus === 'function') {
      const label = btn.textContent.trim();
      // A paginação corta em PROJETOS_POR_PAGINA; anunciar o total do filtro
      // dizia "44 projetos" com 12 na tela.
      const exibidos = Math.min(visibleCount, PROJETOS_POR_PAGINA);
      let msg;
      if (visibleCount === 0) msg = `Nenhum projeto na categoria ${label}.`;
      else if (exibidos < visibleCount) msg = `Exibindo ${exibidos} de ${visibleCount} projetos na categoria ${label}. Use o botão Carregar Mais para ver o restante.`;
      else msg = `Exibindo ${visibleCount} ${visibleCount === 1 ? 'projeto' : 'projetos'} na categoria ${label}.`;
      announceStatus(msg);
    }
  });
});

// ----------------------------------------
// Modal
// ----------------------------------------
const modal = document.getElementById('projetoModal');
const modalClose = document.getElementById('modalClose');

// Proporção do player
// -------------------
// A moldura padrão é 16:9. Conteúdo 9:16 dentro dela fica espremido entre duas
// tarjas pretas, então o container encolhe para 9:16 quando o vídeo é vertical.
//
// As duas listas são geradas offline por `probe_aspect_videos.py` — rode-o de
// novo depois de adicionar vídeos ao portfólio. O YouTube depende disso: o
// iframe não expõe as dimensões e a CSP (connect-src 'self') impede consultar a
// API pelo navegador. Para mp4 local é só para não piscar: o navegador também
// descobre sozinho, mas só quando os metadados chegam, e aí a moldura já entrou
// em 16:9 e muda de tamanho na frente do usuário.
const VIDEOS_YT_VERTICAIS = new Set([
  "C8LcFan2gAs"
]);

const VIDEOS_LOCAIS_VERTICAIS = new Set([]);

/* Tarja preta GRAVADA no arquivo. Quase todo vídeo daqui foi exportado em 9:16 e
   subiu para o YouTube dentro de um container 16:9, com as duas tarjas queimadas
   no vídeo. Para a API isso é um 1280x720 comum — indistinguível de um comercial
   horizontal —, então VIDEOS_YT_VERTICAIS (que lê a moldura) não pega estes.

   A medição sai da capa do YouTube, que é um frame do próprio vídeo e carrega a
   mesma tarja: `python probe_pillarbox_videos.py` gera pillarbox_map.json e
   imprime estas listas. Rode depois de adicionar vídeo novo — sem estar aqui, o
   vídeo apenas se comporta como antes, que é o padrão seguro.

   Serve para o player em tela cheia ampliar até o CONTEÚDO encostar nas bordas.
   Sem isso, no celular o vídeo abre com ~1/10 da largura da tela: a moldura 16:9
   preenche a tela e o conteúdo vertical fica espremido no meio dela.

   A esmagadora maioria é 9:16 exato (as variações de milésimo são ruído de JPEG
   na borda da tarja), então o grupo grande é um Set e só as proporções fora dele
   guardam o número medido. */
const VIDEOS_YT_TARJA = new Set([
  "-2EXpu6Y_RM", "-9l2tGe_1hs", "-Eclfq86EGo", "-HkT1-b3EjM", "-NSvoAL99pM",
  "-SiLgbLMipY", "-TQwyN3Eg6E", "-V-9LwVRXpo", "-WnlPFEMdFg", "-_5TT177-i0",
  "-f56zYQ3fDA", "-m7qP5pd9xQ", "-o7dERVmDUA", "-rruV4XAFxM", "0PY15VxyeTU",
  "0T9tXKLZG2I", "0UvgfcS8l34", "1-VmKHjpzfs", "13_ulJahCIA", "1LFe5LdlON8",
  "1NCpqO2JDYA", "1PnTyixd9VM", "1Ptzf4q0f-0", "1heeu4JlBrs", "1joTeMnRzns",
  "1kdog5TY15k", "1lSjmUXBiAc", "1vJz6i2Oysw", "2KA7xwBr1D4", "2MHPFeMDlHo",
  "2X25AaaKFuw", "2dy78GzXYmI", "2k59DKam2Ak", "2t6zKJiidyo", "2v7iO26xlTA",
  "3-hSdScDuqM", "35LPgKD1boM", "36jEg7uyN4g", "3JxtXPL1IkQ", "3tsSZqYuNlQ",
  "3u9MuBy1MA8", "3vRmgWKQ-KI", "3vt2ctF6ZBg", "3wWNUjj6ELI", "3yGiT5qdrys",
  "433JzW9eKY0", "44Ewt3Ca-VE", "48tcVAUHWQw", "49QCUcSAKuA", "49Wu2PZjiTY",
  "4Uofj7ZBmtw", "4VjXFp7PK4c", "4YAsshDgYrE", "4gqaftd-Wno", "4swS2g9mh80",
  "4vFmVzr2fyM", "4x6q0joaIvc", "53jQhy1RTXA", "58ygYoOz_y4", "5KDSlaL1t_w",
  "5jbZ5utFLyY", "5qStD36HNoQ", "5rYCACBOAYY", "5rciUtPVuL0", "69XENhu2ZLQ",
  "6AJtMY_J2nE", "6HhYfAefd88", "6HoHOCyhWf4", "6KxaueKb_zc", "6NqxW-978Y4",
  "6ZMZNKIWJ4c", "6vif4bpsC1U", "6xUcrJaAO10", "73HEDSjMaq0", "75A3rMytAQE",
  "7ASm4zJXidk", "7C1QEG2m29k", "7F-XTs7O2VE", "7G_XcintAnE", "7S92V-YFi_Q",
  "7XygUZFTdI8", "7Z1O-UByi_M", "7pvCcQZsez4", "7rRFs9geI50", "7s8ah4HarJI",
  "7zsuUDj6fws", "860B_SrEhkk", "872RY8rhtxw", "879bcwYfPKg", "8DOQ9eNbuGU",
  "8PUTeD8Aj5U", "8kdCskFzAsk", "8yoJXviw4i4", "8zVNOrVPzZs", "9BZS3t242m0",
  "9Bu4B6Vjcns", "9Kc2cyKRb7Q", "9bpjUvES1K4", "9cN0JeeCHgc", "9iCdW6UJc-o",
  "9jKktlUZVqc", "9mWoBI4gq9U", "9xypUfGo5nE", "AV3vjr8SrSI", "AdFQAPLVVFo",
  "Aq1O9dt5xWI", "AqVWbTiCiCs", "BBOBwlA6fF0", "BJvLyfX2h5A", "BUz4VewUxJ0",
  "BVxlxR_CRKc", "BZy6jB2r5pY", "B_2bS-q02n8", "C8fOvcxr_7E", "CD0-WI3Cl6Q",
  "CVVdJetIjVk", "CVmumik2hnw", "C_1KwT9qjWo", "CfLLQlnjgkg", "CmNwHyH0wso",
  "D3ndPDIEwQ0", "DDXT9lkQUK4", "DVo5UwG7zSU", "DWEWlJZtEUY", "DWJ4yAtYNoQ",
  "DhLTs4AGi-8", "DlqE5_TP6L0", "DoWeEwO9Eb8", "DrcgiaJ2K6o", "E4wm7LWDHGA",
  "EJCbUlPcEsw", "EReFfZhL_r4", "EYHTgYp1Umg", "ElRGkVwd7ts", "F4qxnn5gmHM",
  "FBE1MW1hyvg", "FK1GiTPrnt4", "FdtGaoMJfq8", "FgF_fDoVYXk", "FoHBGD6Fhok",
  "GL8dWgbun18", "GMGoiJaMvo4", "GQn-bgQy1XU", "G_ggKHUkqJ8", "GbRmuDDoU9M",
  "GbXPStW3ICo", "H2tWDso6ScE", "HN4I6uBSLuY", "Hef2F2YkWBY", "HoHtVzNKMMY",
  "HrIE4gV11jA", "I1PYDVfc2A4", "I3OYnOGyxJs", "I5QmoGohwPI", "ISe7rscHKVw",
  "IV1yjTzWiUI", "IdynLiO1-Dk", "IptEabWDjW0", "IsYjN2K7zkw", "IxfzC-BVmVA",
  "J58_VMwT7E4", "JKvGdRN-eeE", "JbdzrKKP6Qw", "Jcpy7kJwQTM", "JsT9oAogP4o",
  "K-FR4hVqPRc", "K9r_trZzBJ8", "KArk5ZJES3A", "KS0rgWmvGzc", "KVFNqq-0B6M",
  "KZroIhBn2tE", "KfAy2GJmw0I", "KkDAblY2_qM", "Km8Mw4ew1sE", "KnAVcVZXizM",
  "L4Kli6X2Mis", "L9DDlLiVsqc", "LJs7g6_08vs", "LgtyB5yGwk0", "LoOTy7du6Iw",
  "M17yhOXbkcU", "MGnkhl2Dx84", "ML1ukiLzuzA", "MSv7PkJwgvU", "MURgCVfDNbg",
  "Mbojsdmolac", "Mh_TPDkDH70", "MvX5EXOkXqg", "MvwBEtwZ6XM", "NDl-BKL_jQA",
  "NEHleVfNaZQ", "NT3ixIxn9Fc", "NVcXhACOIx4", "NgqudglKjYY", "Nj75nnQPwtE",
  "NrwwmOnYfUk", "NzpLW_es2JA", "O0xg4LJcnTY", "O72nhv6J6SY", "OFMijRGWQcw",
  "OIC_kkT4u-o", "OTFYJYOT2Uo", "O_Y6-vdgDDY", "Od1BqBgoJ9c", "OdCiyIQH-rE",
  "Oo5AF_iUASU", "OqvXQHW-CTs", "OuHLFkBeXoE", "P0qRbPVlkcY", "P6SkAXCI41g",
  "P8DqRIRCrPE", "PExvD8hVBlQ", "PKpjAHDR4yU", "PNNXRIiaq5U", "PVuKOKW0TMw",
  "PYQ-HQhlDFU", "Pa63ewjV_Ig", "Pe50lqGN3zw", "PfB7avwrrAs", "Ph6IPxIDLLw",
  "PqmGzcPrixw", "Pwqr0TFxOAo", "QBQx_zq-m6w", "QLF4xBQ30jo", "Qa3xcRYRV_o",
  "RENf_JTMZ5A", "RKgkpnGdkOM", "RMPKvAVqwJ8", "RQUdYKJSFD4", "RQiKHx6hAmI",
  "RWnOjv4W9po", "RYT7zCn32dU", "R_eMeHFFFVM", "Rh9au-MNS-8", "RzaWv1-lxQ0",
  "S0j8u7mk5m0", "S7eCNcNnqpw", "SB9TvZa4G-A", "SDL5JRfZU9o", "STDiMaj-5hE",
  "SfxQcOjKLU4", "SifzvaTS70Y", "Sx-Rylazlh4", "TFU6R7oTlUQ", "TGVVJxBPTHQ",
  "THQYuflaSYU", "TKbhu1ePwgA", "TMiHks55BgA", "TNwbZRTjOZI", "TRxWckgUgwU",
  "TTP5YQles-k", "ThbjiI7GgVI", "TqXiHSydBEw", "TqrsjTIEqhY", "TtfjanvFocw",
  "Tu1D2ugM_mA", "Ty9WguB2QLY", "U79hizyMLaM", "UBiPwU0Kkzw", "UMCTBg0Aog0",
  "UOhP1uIfD3k", "UbxUor7dgD4", "UdgJsE0Lyu0", "Uu36LkjoKtc", "V1j8_wTIHJM",
  "VJFGHtAWCWQ", "VNMPOTf5reY", "VSz0gSqmiDE", "VUx0Rxx0_no", "VX3XeDdLe4A",
  "VcvxRWe8mkI", "VtdzPWuFX0w", "VwR9ksjnl0w", "W2SpYLt4d9A", "W3cPrLIoQms",
  "WID5OYWU8xY", "WQKvY6xmOhs", "WQqyTjkW67I", "WcIZ0SyAeZA", "WuBWnN4t7to",
  "Wv1lnqe9b94", "WzLgP64ctkw", "X4SLuPfPzlQ", "X8KblkSc3r0", "XIu7SO5hxZo",
  "XNKlYL9lKBA", "Xn5h4xDTY6g", "XuL7wexZg6g", "Xwdx-OOk_0U", "Y3Ha-wHWAiA",
  "Y4yW1to3re8", "Y6SqHlpv3RM", "Y7AiWpRCHcA", "YG6fXxkGmdM", "Y_zMlbARUG8",
  "Yzyqr_sNQNk", "ZCgxHei4D6I", "ZT8eawnV8p4", "ZUQlSJj1fAE", "ZhV0ww47bk4",
  "ZkgDj_WIA8Y", "ZuonxxzGqcE", "Zyl1AMK-wHs", "_0dUiLv4qbQ", "_QSbkxU6xVQ",
  "_TCqHcgqZdI", "_XOpG3DeS0E", "_aTr2OMEiPs", "_tXUJVjclUs", "aJYINzKnweI",
  "aQG2M8aLwfA", "aQjrIn8v7gI", "aaEhGNY_sQU", "an_wiA3e7mU", "aoAy0_wMQGA",
  "b73JXIya8cY", "bAM16jswkMg", "bCQmkH50a8s", "bL1QKnbPACg", "bM1w0WL-N4I",
  "bMkx1BOe44U", "bhDld0yNZUw", "bxIgQU1I9RE", "c-gHr8KRzyw", "cBGTodEPCuU",
  "cF1syOFPE7M", "cFIjWD32UB0", "cZurkdSZDec", "cdVMwx2pjwQ", "cfWFu7zlyFQ",
  "ckrM_e-58Zs", "cwhzu-foUs0", "cz2A4uSbQOI", "d0qnoEjHgOM", "d2t2Pi6X0XQ",
  "d46xwRo3Tjw", "d8HKRjdFRY8", "dFBLa-oVYV0", "dKUhat5biSg", "dVpzzASuG4Y",
  "dYoqcyU082E", "daS4IjfpigA", "dg09dXXLVGU", "dmVpaBDXIqI", "dpBXykL1CRM",
  "dxdNxe9Zzg4", "dzj3ngFJmK0", "e4Z1z0q2KDw", "eOt6VXZns4s", "eWCYoHhu57Y",
  "ein__DWHnh0", "ej84rrYAzZA", "etwKYRii-PQ", "euSotih5hqs", "ev8_gDjqR4g",
  "ez-at7lP7HY", "fCEIr6KWItA", "fMHNZbbcQJE", "fjBwFzbjzgw", "fopYpuObULw",
  "fwhdF2NlIpY", "g-MEwRKpeT4", "gHgW5exW-6k", "gQvE6zuFLR4", "gY-Qb8YOP1A",
  "ga8O04wMf40", "gaw6A7pmmBc", "gbVcmDSMZ90", "gexMpN0aSZE", "h5ZbUewydlE",
  "hnbTssGw-Hs", "hvzXSqK7ysk", "i6tnNyhzK-Q", "iBLVYhc1lNQ", "iSFowsarqrQ",
  "iTBwPlIWLwo", "iXMJt6yicoE", "igqbOIAN1s4", "ii1zsUCsKaw", "izoH41Te-Vw",
  "j0Eh-m6qmPg", "jDgIq-75EvQ", "jInRNm1CRSw", "jJlTNW5L8r8", "jP0vGWfg3Vc",
  "jRCZI9vI4TY", "jmZ7Uab2hpY", "jpXsc0H4QVA", "jxHghz1u2OI", "k3ozkk3OZVM",
  "k58aVMVH9Sw", "kGNkZJq9GUc", "kGZHDLwl_5E", "kRs4zbA0B-U", "kW0yqcZoiMs",
  "khg29vLriUc", "kt4bPfBPMYw", "l5PiIUoa8Is", "l5rExGkiRTo", "lH-SgFOGpJY",
  "lSF5HQzfglE", "lXiBZ6NHzHM", "lZBe8nEN6hk", "l_NFuiXX8Hs", "lg6CRRu62m8",
  "lx8l6P-GmEI", "lyrgIE4SHbM", "m4u72jlB-Tw", "m6DhIZuCuLs", "m7DLJqcJecU",
  "mATBN8ULM6o", "mD25X1GMypY", "mGz7jWVNDqw", "mKAlH0IPnYs", "mO27JR1aYGw",
  "mV13Vf1yRzg", "metF5HqeBy0", "mlVp5VuIlF0", "mxX3cv0Dqj0", "n9aPlT6_KqE",
  "nLsCifRsfVA", "nXS3De32PSY", "nhuMdmF98zA", "nmyY1x5cS_Y", "nqgNfNBQ4mc",
  "nrWPZMy85Ys", "ntZ5FZcphzM", "nxfehOV9_vE", "nxw8GzVxhZw", "o0mx1oSki2k",
  "o38LV90mbXA", "oE_jYqTHzAU", "oOh-g3OiCWo", "oSLYs1TB22A", "og-ujl2b2X4",
  "otPsDTAN-iM", "ozhdJtYqrTs", "p6FXXTSpL0E", "pI1O5y1Mxps", "pJfBXKSByCc",
  "pM1HCsq2pZw", "pNVspyGAHms", "ph6-fETnA7g", "pipzmvZqiuU", "qLu3vudI7As",
  "qb2jJbX8j3w", "r5UP4Wt0h3M", "rEGK16dni-8", "rI1Avy1hz1c", "ratqvzQX73Y",
  "rprRW3ReCoo", "rtLXU60r4Qc", "rvWxO415PTw", "sIuPMWH3Iek", "sYB5NegUsbk",
  "s_vau70jTYY", "sd6R4k0kiBM", "skn_frmGPg4", "srXIpTh6Ips", "t7ukjsCZY6M",
  "tL6MSoLIWPs", "tMDNOb91s1Q", "tTeTbjNalJY", "tdXXqQLKeCA", "thP2xd7T1ok",
  "topA6s23vLk", "tx2GDqTC7r4", "uH4KK0HTjHI", "ubhaAB_eEjk", "ud2cfUj3zzk",
  "udU_zSYwp38", "ugzawOFiRLg", "ukGK-l6WyMU", "uqw2XmN7Vjw", "uyJf71ov1Uo",
  "v-7Jdnsf1tg", "v6esQrHSqlU", "v962tIyJ3VU", "vC3ObmufVpo", "vEAYovMcRnM",
  "vHKHH4UBFPg", "vO0ZCGvncRI", "vPQww1qTQrs", "vQDcssK0ohA", "vR6PoRlKxO4",
  "vVuiNZk6zKc", "vpKD1pOlHDc", "w8m4f5H439w", "wKvkhHMKs2s", "wNll1WXo_EY",
  "wTgDYMoxXkY", "wV5lv_6-grk", "wjr5-3z3hpI", "wsDZVmBUrNo", "x7UEgPPzGmc",
  "x7xXZs3LeEw", "x8BGqs7Hpgg", "xDe-4vMFMGM", "xTpNvOQOkPU", "xiM6_X6yALw",
  "xux8Z7bUgpY", "y5_iDsHXKRE", "yDUXW76PUmk", "yDwK_0ma93s", "yVjto8K7BqQ",
  "y_DVjSTJGkA", "yp5di3n_lM8", "yypqTjCPpfs", "z490SYGwyBE", "zJKsB2zMy58",
  "zPrMXgucQFU", "zTDNCe8lSjs", "zcFKV5W4YgE", "zlgZVZlnYys", "zxeRSTxanAY",
  "zyTZ9ZawHDQ"
]);

/* Conteúdo com tarja em proporção que não é 9:16 — 4:3 antigo, e alguns cortes
   mais estreitos. Guardam a proporção medida porque a fórmula do tamanho em tela
   cheia deriva dela. */
const VIDEOS_YT_TARJA_OUTROS = new Map([
  ["2JwwXfYXo4k", 0.471],
  ["3ZK9KNnVUuE", 0.478],
  ["4fVpJOqWRjY", 1.333],
  ["8kdZVMwr3Gc", 1.333],
  ["AghqJJ8bfP0", 1.333],
  ["Hl5U6xSQ-o0", 0.467],
  ["JAsHoP3Y214", 0.539],
  ["NCDBzfPAjK0", 1.333],
  ["YdDfLK_gFSg", 1.333],
  ["flKhFJS4u8U", 1.333],
  ["zaRhDGWtjM0", 1.333],
]);

/* Proporção (largura/altura) do conteúdo real dentro da moldura, ou null quando
   o vídeo preenche a moldura inteira e não há nada a compensar. */
function proporcaoConteudoYT(id) {
  if (VIDEOS_YT_TARJA.has(id)) return 9 / 16;
  return VIDEOS_YT_TARJA_OUTROS.get(id) ?? null;
}


// O Instagram tem moldura própria, medida no navegador post a post. Ele NÃO usa
// modal__video--vertical (9:16): ali o iframe fica com ~395px de largura, o
// Instagram encolhe o vídeo e a barra de curtidas entra no campo de visão.
//   - post vertical  → 4:5 (a mais alta do feed): vídeo inteiro, no desktop e no
//     celular, com pillarbox nas laterais;
//   - post horizontal → 16:9 (o padrão do player). Numa moldura 4:5 a barra
//     "Ver mais no Instagram" atravessa o meio do vídeo.
const POSTS_IG_ALTOS = new Set([
  "DVODcCbAEbY",
  "DVyIN0uERJL"
]);

function codigoInstagram(url) {
  const m = /instagram\.com\/(?:p|reel|tv)\/([A-Za-z0-9_-]+)/.exec(url || '');
  return m ? m[1] : null;
}

// O embed do Instagram é montado a partir do código do post, nunca da URL crua:
// só o shortcode entra na string final, então nada que venha do dado consegue
// escapar para outro host ou pendurar parâmetro no src do iframe.
function urlEmbedInstagram(url) {
  const m = /instagram\.com\/(?:p|reel|tv)\/([A-Za-z0-9_-]+)/.exec(url || '');
  return m ? `https://www.instagram.com/p/${m[1]}/embed/` : null;
}

// O embed do Instagram vem com a moldura do post (cabeçalho do perfil, curtidas,
// caixa de comentário). scrolling="no" evita a barra de rolagem interna e o
// container recorta a papelada de baixo, deixando cabeçalho + vídeo à mostra.
function htmlEmbedInstagram(url) {
  const src = urlEmbedInstagram(url);
  if (!src) return '';
  return `<iframe class="modal__video-ig" src="${src}" scrolling="no" frameborder="0" allowtransparency="true" allow="encrypted-media; fullscreen" title="Post do Instagram"></iframe>`;
}

/* Parâmetros de todo player do YouTube do site, num lugar só — eram três cópias
   da mesma string, e uma delas sempre ficava para trás.

   cc_load_policy=0 desliga a legenda automática. Ela entrava por conta própria e
   ficava por cima do vídeo; pior ainda depois que o player passou a ser ampliado
   em tela cheia, porque a legenda é desenhada na largura da MOLDURA e as pontas
   dela saíam da tela. O botão CC continua na barra de controles — o embed não
   tem parâmetro para esconder um botão isolado, só controls=0, que derrubaria a
   barra inteira —, então quem quiser legenda ainda liga com um toque.

   cc_lang_pref=pt para que esse toque traga português, e não a tradução
   automática para o idioma do navegador de quem visita.

   controls=0 tira a barra do YouTube inteira. Não é preferência estética: o
   player é ampliado em tela cheia (ver style.css, --moldura-w), e a interface do
   YouTube é desenhada na largura da MOLDURA — numa tela de 390px a barra fica com
   1234px e as pontas dela, o play e o botão de tela cheia, caem para fora. Some
   junto o botão CC e o título sobreposto, que o modestbranding não esconde mais
   desde que o YouTube o descontinuou em 2023. O toque na tela continua pausando.

   vq=hd1080 é uma dica, não uma ordem: o YouTube escolhe a qualidade pelo tamanho
   do player, pela banda e pela conta de quem assiste, e ignora o parâmetro quando
   quer. Fica porque não custa nada — quem realmente puxa a qualidade para cima é
   o player ser grande, e é isso que ajustarResolucaoYT garante mais abaixo.

   Não há mute=1 aqui, de propósito: o vídeo toca com som. O navegador só permite
   som sem gesto do usuário quando a mídia está muda, mas aqui o iframe nasce
   dentro do clique que abre o player — o gesto existe, e a permissão vem com
   ele. Isso NÃO vale para o vídeo de fundo do hero, que começa sozinho e
   continua mudo em outro trecho do arquivo. */
const PARAMS_YT = 'rel=0&modestbranding=1&controls=0&cc_load_policy=0&cc_lang_pref=pt&enablejsapi=1&vq=hd1080';

/* O que os parâmetros da URL não garantem, mandado pela API do iframe — daí o
   enablejsapi=1 lá em cima.

   Legenda: cc_load_policy=0 sozinho não segura. O parâmetro só diz "respeite a
   preferência do usuário", nunca "desligue", e o YouTube liga a legenda
   automática por conta própria em alguns casos. unloadModule é o que desliga.

   Volume: o player guarda a última preferência de quem assiste, então um
   visitante que baixou o volume em outro vídeo do YouTube chegaria aqui com o
   som pela metade. setVolume(100) alinha todo mundo no máximo. A prévia muda da
   grade passa som: false, porque ela precisa continuar muda. */
function prepararPlayerYT(container, { som = true } = {}) {
  const iframe = container && container.querySelector('iframe');
  if (!iframe || !iframe.contentWindow) return;

  if (som) ajustarResolucaoYT(iframe);

  const enviar = (mensagem) => {
    try {
      iframe.contentWindow.postMessage(JSON.stringify({ ...mensagem, id: 1, channel: 'widget' }), '*');
    } catch (e) { /* iframe já trocado ou descarregado */ }
  };

  // Apagar a FAIXA, não descarregar o módulo. unloadModule('captions') parece o
  // comando óbvio e é uma armadilha: ele tira o módulo, o player recarrega o
  // módulo sozinho porque precisa dele, e a legenda volta ligada alguns segundos
  // depois — o efeito é uma legenda que pisca e retorna. setOption com track
  // vazio desmarca a faixa e ela não volta. Medido no navegador, não deduzido.
  //
  // Precisa repetir porque no instante do handshake a faixa ainda não existe: ela
  // chega junto com o vídeo, já selecionada. Um comando só desmarca o que ainda
  // não está lá e a legenda aparece depois, como se nada tivesse sido pedido.
  const desligarLegenda = () => {
    enviar({ event: 'command', func: 'setOption', args: ['captions', 'track', {}] });
  };

  const preparar = () => {
    desligarLegenda();
    [400, 1000, 2000, 3500, 6000, 9000].forEach(ms => setTimeout(desligarLegenda, ms));

    if (!som) return;
    // Som no talo, uma vez só: repetir sequestraria o volume de quem baixou o som
    // no meio do vídeo. unMute antes de setVolume porque o volume gravado não
    // vale nada enquanto o player estiver mudo — e o visitante pode chegar com o
    // player mudo por preferência salva do YouTube dele.
    enviar({ event: 'command', func: 'unMute', args: [] });
    enviar({ event: 'command', func: 'setVolume', args: [100] });
    // Pedido de qualidade. O YouTube tratou setPlaybackQuality como sugestão e
    // depois o descontinuou — ele decide sozinho pelo tamanho do player e pela
    // banda. Mandar não atrapalha e cobre o caso de a dica ainda ser ouvida.
    enviar({ event: 'command', func: 'setPlaybackQuality', args: ['hd1080'] });
  };

  // O handshake não é formalidade: mandar `command` antes dele faz o embed lançar
  // "isExternalMethodAvailable is not a function" no console do visitante — o
  // player ainda não ligou a ponte que interpreta comandos. Manda-se `listening`,
  // espera-se a primeira resposta dele, e só então o comando vale.
  //
  // E o `listening` precisa ser repetido até a resposta chegar. O iframe acabou de
  // nascer quando esta função roda: um envio único cai na página em branco que
  // existe antes do embed carregar, se perde, e o player nunca responde — era por
  // isso que a legenda continuava ligada mesmo com todo o código acima. A API
  // oficial do YouTube faz a mesma insistência.
  let preparado = false;
  const aoResponder = (evento) => {
    // Iframe descartado (o container é reaproveitado entre vídeos): solta o
    // listener na próxima mensagem que chegar de qualquer player.
    if (!iframe.isConnected) {
      window.removeEventListener('message', aoResponder);
      return;
    }
    if (evento.source !== iframe.contentWindow) return;
    if (!preparado) {
      preparado = true;
      clearInterval(insistir);
      clearTimeout(desistir);
      preparar();
      return;
    }
    // Depois do handshake o player avisa quando volta a tocar (onStateChange 1) e
    // quando carrega o módulo de legenda (onApiChange) — os dois momentos em que
    // a faixa automática pode voltar selecionada.
    let dados;
    try { dados = JSON.parse(evento.data); } catch (e) { return; }
    if (dados.event === 'onApiChange' || (dados.event === 'onStateChange' && dados.info === 1)) {
      desligarLegenda();
    }
  };
  window.addEventListener('message', aoResponder);

  const insistir = setInterval(() => enviar({ event: 'listening' }), 250);
  // Player que nunca responde (bloqueio de terceiros, rede caída) não pode deixar
  // o listener preso à página para sempre.
  const desistir = setTimeout(() => {
    clearInterval(insistir);
    window.removeEventListener('message', aoResponder);
  }, 10000);

  enviar({ event: 'listening' });
}

/* Qualidade de verdade. O YouTube escolhe a resolução pelo tamanho do player em
   pixels FÍSICOS (largura CSS × devicePixelRatio) e ignora vq e
   setPlaybackQuality. Medido no navegador: com o player do modal em ~960px ele
   ficava em 720p mesmo com 1080p disponível; a partir de ~1800px físicos no lado
   maior ele passa para 1080p.

   Então o iframe é renderizado no tamanho que pede 1080p e reduzido com
   transform até caber na moldura. Para quem assiste nada muda — controls=0 tira a
   interface que ficaria miúda, e o toque continua acertando o player, porque o
   navegador aplica o transform também no clique. O player é que passa a se
   enxergar grande e busca o arquivo em 1080p. Quando a moldura já é grande o
   bastante (tela cheia num monitor), a escala fica em 1 e nada é feito.

   A escala vive numa variável CSS no <lite-youtube> (ver style.css) e é
   recalculada a cada mudança de tamanho — abrir em tela cheia, girar o celular.
   A banda de quem assiste continua mandando: numa conexão fraca o YouTube desce a
   qualidade de qualquer jeito. */
const LADO_MAIOR_1080 = 1920;

function ajustarResolucaoYT(iframe) {
  const lyt = iframe.parentElement;
  if (!lyt || lyt.tagName !== 'LITE-YOUTUBE' || lyt._observadorResolucao) return;
  if (typeof ResizeObserver !== 'function') return;

  const observador = new ResizeObserver(([entrada]) => {
    if (!lyt.isConnected) {
      observador.disconnect();
      return;
    }
    const { width, height } = entrada.contentRect;
    const ladoMaior = Math.max(width, height) * (window.devicePixelRatio || 1);
    if (!ladoMaior) return;
    const escala = Math.max(1, LADO_MAIOR_1080 / ladoMaior);
    lyt.style.setProperty('--yt-escala', escala.toFixed(3));
  });
  observador.observe(lyt);
  lyt._observadorResolucao = observador;
}

/* Vídeos em 1080p servidos pelo próprio site, no lugar do player do YouTube.

   Por quê: no celular o YouTube trava o vídeo incorporado em 480p, mesmo com
   banda sobrando e o 1080p disponível, e nenhum comando aceito pelo embed muda
   isso — medido num Galaxy A15 real em 26/10/2026. Com o arquivo hospedado por
   nós, não há quem rebaixe a qualidade: o arquivo é 1080p e é ele que toca.

   Os arquivos vêm dos ORIGINAIS do ClickUp (melhores que a cópia recomprimida
   pelo YouTube), convertidos para H.264 1080p, CRF 20, teto de 8 Mbps — o
   original chega a 20 Mbps e engasgaria no 4G. Ficam nos Releases do repositório
   savylla-adryan-videos: gratuito, sem limite de espaço total nem de banda. Os
   vídeos continuam no YouTube como acervo; o youtubeId segue sendo a chave.

   Sem original no ClickUp, 13 vieram da melhor fonte que havia (YouTube, Drive,
   o mp4 antigo do repositório ou arquivo enviado pela dona), com a tarja do
   YouTube cortada. Seis não existem acima de 1080p em fonte nenhuma e sobem sem
   recompressão, na resolução nativa: 4fVpJOqWRjY, 8kdZVMwr3Gc, zaRhDGWtjM0,
   NCDBzfPAjK0, Kl1GaslcCbA e lg6CRRu62m8.

   Vídeo fora desta lista, ou cujo arquivo falhar ao carregar, toca pelo YouTube
   como antes. Migrar um cliente = subir os arquivos e acrescentar os ids aqui. */
const BASE_VIDEOS_1080 = 'https://github.com/Savylla/savylla-adryan-videos/releases/download/1080p/';
const VIDEOS_1080 = new Set([
  // Agibank — 8 vídeos
  "-rruV4XAFxM", "AV3vjr8SrSI", "EReFfZhL_r4", "O0xg4LJcnTY", "h5ZbUewydlE",
  "srXIpTh6Ips", "vHKHH4UBFPg", "yp5di3n_lM8",
  // Aiqfome — 4 vídeos
  "NDl-BKL_jQA", "iTBwPlIWLwo", "jJlTNW5L8r8", "yDwK_0ma93s",
  // Allfluence — 10 vídeos
  "1heeu4JlBrs", "1kdog5TY15k", "CmNwHyH0wso", "JKvGdRN-eeE", "QLF4xBQ30jo",
  "fMHNZbbcQJE", "fwhdF2NlIpY", "mATBN8ULM6o", "wKvkhHMKs2s", "zlgZVZlnYys",
  // Atacadão — 1 vídeo
  "-2EXpu6Y_RM",
  // Baby Sec — 4 vídeos
  "9BZS3t242m0", "J58_VMwT7E4", "Km8Mw4ew1sE", "jP0vGWfg3Vc",
  // Bet Nacional — 2 vídeos
  "BBOBwlA6fF0", "V1j8_wTIHJM",
  // Bradesco — 11 vídeos
  "1NCpqO2JDYA", "2t6zKJiidyo", "7F-XTs7O2VE", "DDXT9lkQUK4", "EJCbUlPcEsw",
  "I1PYDVfc2A4", "M17yhOXbkcU", "R_eMeHFFFVM", "SDL5JRfZU9o", "UdgJsE0Lyu0",
  "xiM6_X6yALw",
  // Bravecto — 11 vídeos
  "7s8ah4HarJI", "8DOQ9eNbuGU", "C8LcFan2gAs", "DrcgiaJ2K6o", "L9DDlLiVsqc",
  "P0qRbPVlkcY", "iXMJt6yicoE", "lH-SgFOGpJY", "rvWxO415PTw", "vR6PoRlKxO4",
  "y_DVjSTJGkA",
  // Bullsbet — 4 vídeos
  "H2tWDso6ScE", "MvwBEtwZ6XM", "TRxWckgUgwU", "nLsCifRsfVA",
  // Carolina Herrera — 5 vídeos
  "7ASm4zJXidk", "S0j8u7mk5m0", "Xwdx-OOk_0U", "cF1syOFPE7M", "qLu3vudI7As",
  // Cassino.Bet — 2 vídeos
  "XNKlYL9lKBA", "thP2xd7T1ok",
  // Claro — 5 vídeos
  "Hl5U6xSQ-o0", "OTFYJYOT2Uo", "RzaWv1-lxQ0", "TNwbZRTjOZI", "WQKvY6xmOhs",
  // Devassas — 3 vídeos
  "4fVpJOqWRjY", "8kdZVMwr3Gc", "zaRhDGWtjM0",
  // Dominos — 8 vídeos
  "7C1QEG2m29k", "7XygUZFTdI8", "NgqudglKjYY", "Pe50lqGN3zw", "TqrsjTIEqhY",
  "jmZ7Uab2hpY", "o0mx1oSki2k", "pNVspyGAHms",
  // Drogasil — 50 vídeos
  "-WnlPFEMdFg", "3vRmgWKQ-KI", "3vt2ctF6ZBg", "4Uofj7ZBmtw", "5rciUtPVuL0",
  "73HEDSjMaq0", "9bpjUvES1K4", "9jKktlUZVqc", "BJvLyfX2h5A", "C_1KwT9qjWo",
  "CfLLQlnjgkg", "DlqE5_TP6L0", "GL8dWgbun18", "GbXPStW3ICo", "HN4I6uBSLuY",
  "JAsHoP3Y214", "MSv7PkJwgvU", "NVcXhACOIx4", "OIC_kkT4u-o", "O_Y6-vdgDDY",
  "Oo5AF_iUASU", "PNNXRIiaq5U", "Pwqr0TFxOAo", "ThbjiI7GgVI", "UbxUor7dgD4",
  "VUx0Rxx0_no", "VwR9ksjnl0w", "W2SpYLt4d9A", "WID5OYWU8xY", "WzLgP64ctkw",
  "X4SLuPfPzlQ", "ZCgxHei4D6I", "_aTr2OMEiPs", "an_wiA3e7mU", "bCQmkH50a8s",
  "cZurkdSZDec", "dpBXykL1CRM", "fopYpuObULw", "gexMpN0aSZE", "iSFowsarqrQ",
  "k58aVMVH9Sw", "n9aPlT6_KqE", "nxfehOV9_vE", "tMDNOb91s1Q", "tTeTbjNalJY",
  "tx2GDqTC7r4", "wTgDYMoxXkY", "wV5lv_6-grk", "y5_iDsHXKRE", "zyTZ9ZawHDQ",
  // Faculdade Estácio — 24 vídeos
  "-Eclfq86EGo", "-HkT1-b3EjM", "-TQwyN3Eg6E", "2MHPFeMDlHo", "3wWNUjj6ELI",
  "4VjXFp7PK4c", "C8fOvcxr_7E", "FBE1MW1hyvg", "L4Kli6X2Mis", "Sx-Rylazlh4",
  "TqXiHSydBEw", "UBiPwU0Kkzw", "Y4yW1to3re8", "ZuonxxzGqcE", "aQjrIn8v7gI",
  "cz2A4uSbQOI", "ein__DWHnh0", "ii1zsUCsKaw", "jxHghz1u2OI", "kRs4zbA0B-U",
  "m7DLJqcJecU", "mxX3cv0Dqj0", "zPrMXgucQFU", "zcFKV5W4YgE",
  // Força da Terra — 1 vídeo
  "Kl1GaslcCbA",
  // Gama — 4 vídeos
  "G_ggKHUkqJ8", "OFMijRGWQcw", "TFU6R7oTlUQ", "pJfBXKSByCc",
  // Garagem Coletiva — 7 vídeos
  "2MYGc6lUzJQ", "AghqJJ8bfP0", "NCDBzfPAjK0", "Wp7oNIgtDow", "YdDfLK_gFSg",
  "flKhFJS4u8U", "sRbWaofh7fk",
  // Grupo Carrefour — 3 vídeos
  "DWJ4yAtYNoQ", "d8HKRjdFRY8", "nXS3De32PSY",
  // Intimus — 2 vídeos
  "Xn5h4xDTY6g", "tL6MSoLIWPs",
  // Kabum — 4 vídeos
  "49QCUcSAKuA", "MURgCVfDNbg", "Y6SqHlpv3RM", "l_NFuiXX8Hs",
  // LG — 5 vídeos
  "36jEg7uyN4g", "6HhYfAefd88", "l5PiIUoa8Is", "otPsDTAN-iM", "topA6s23vLk",
  // Livelo — 10 vídeos
  "-V-9LwVRXpo", "5KDSlaL1t_w", "BUz4VewUxJ0", "IptEabWDjW0", "RENf_JTMZ5A",
  "XIu7SO5hxZo", "lSF5HQzfglE", "lZBe8nEN6hk", "v-7Jdnsf1tg", "wsDZVmBUrNo",
  // Magazine Luiza — 37 vídeos
  "-f56zYQ3fDA", "0PY15VxyeTU", "3-hSdScDuqM", "5jbZ5utFLyY", "5qStD36HNoQ",
  "6ZMZNKIWJ4c", "7G_XcintAnE", "7Z1O-UByi_M", "872RY8rhtxw", "Aq1O9dt5xWI",
  "GQn-bgQy1XU", "GbRmuDDoU9M", "KS0rgWmvGzc", "KVFNqq-0B6M", "LoOTy7du6Iw",
  "NzpLW_es2JA", "OqvXQHW-CTs", "Uu36LkjoKtc", "VSz0gSqmiDE", "WQqyTjkW67I",
  "Yzyqr_sNQNk", "aQG2M8aLwfA", "cFIjWD32UB0", "d2t2Pi6X0XQ", "g-MEwRKpeT4",
  "k3ozkk3OZVM", "nmyY1x5cS_Y", "nrWPZMy85Ys", "o38LV90mbXA", "r5UP4Wt0h3M",
  "ubhaAB_eEjk", "ugzawOFiRLg", "ukGK-l6WyMU", "uyJf71ov1Uo", "vPQww1qTQrs",
  "xux8Z7bUgpY", "yDUXW76PUmk",
  // Mercado Pago — 48 vídeos
  "-NSvoAL99pM", "-o7dERVmDUA", "0T9tXKLZG2I", "0UvgfcS8l34", "6xUcrJaAO10",
  "9iCdW6UJc-o", "CVmumik2hnw", "DoWeEwO9Eb8", "F4qxnn5gmHM", "FgF_fDoVYXk",
  "Mh_TPDkDH70", "NT3ixIxn9Fc", "Od1BqBgoJ9c", "RWnOjv4W9po", "SfxQcOjKLU4",
  "TTP5YQles-k", "TtfjanvFocw", "W3cPrLIoQms", "XuL7wexZg6g", "Y3Ha-wHWAiA",
  "bMkx1BOe44U", "bhDld0yNZUw", "cBGTodEPCuU", "ckrM_e-58Zs", "cwhzu-foUs0",
  "d0qnoEjHgOM", "dFBLa-oVYV0", "dxdNxe9Zzg4", "ez-at7lP7HY", "hvzXSqK7ysk",
  "izoH41Te-Vw", "jInRNm1CRSw", "lXiBZ6NHzHM", "m4u72jlB-Tw", "mKAlH0IPnYs",
  "mO27JR1aYGw", "oE_jYqTHzAU", "og-ujl2b2X4", "rI1Avy1hz1c", "ratqvzQX73Y",
  "sYB5NegUsbk", "v6esQrHSqlU", "vEAYovMcRnM", "vVuiNZk6zKc", "xDe-4vMFMGM",
  "yVjto8K7BqQ", "z490SYGwyBE", "zxeRSTxanAY",
  // Movida — 8 vídeos
  "1vJz6i2Oysw", "3yGiT5qdrys", "8zVNOrVPzZs", "CD0-WI3Cl6Q", "IxfzC-BVmVA",
  "JsT9oAogP4o", "cdVMwx2pjwQ", "fjBwFzbjzgw",
  // Mycon — 8 vídeos
  "49Wu2PZjiTY", "4swS2g9mh80", "KArk5ZJES3A", "MGnkhl2Dx84", "dYoqcyU082E",
  "gQvE6zuFLR4", "tdXXqQLKeCA", "x7xXZs3LeEw",
  // Neo Energia — 10 vídeos
  "2JwwXfYXo4k", "4x6q0joaIvc", "53jQhy1RTXA", "HrIE4gV11jA", "PVuKOKW0TMw",
  "RQUdYKJSFD4", "TGVVJxBPTHQ", "U79hizyMLaM", "bL1QKnbPACg", "p6FXXTSpL0E",
  // Nestlé / Kitkat — 5 vídeos
  "K9r_trZzBJ8", "RQiKHx6hAmI", "YG6fXxkGmdM", "bAM16jswkMg", "zJKsB2zMy58",
  // Nestlé / Nescau — 4 vídeos
  "-_5TT177-i0", "Q1hbdDCajbs", "X8KblkSc3r0", "x8BGqs7Hpgg",
  // Nestlé / Nutren — 2 vídeos
  "6HoHOCyhWf4", "Zyl1AMK-wHs",
  // Netshoes — 14 vídeos
  "2v7iO26xlTA", "5rYCACBOAYY", "7zsuUDj6fws", "I3OYnOGyxJs", "I5QmoGohwPI",
  "TKbhu1ePwgA", "UOhP1uIfD3k", "VX3XeDdLe4A", "ZkgDj_WIA8Y", "euSotih5hqs",
  "pI1O5y1Mxps", "ph6-fETnA7g", "uH4KK0HTjHI", "vC3ObmufVpo",
  // Philco Britânia — 1 vídeo
  "ozhdJtYqrTs",
  // Philips — 4 vídeos
  "8PUTeD8Aj5U", "OdCiyIQH-rE", "TMiHks55BgA", "rtLXU60r4Qc",
  // Projetos IA — 1 vídeo
  "lg6CRRu62m8",
  // Raia — 64 vídeos
  "-SiLgbLMipY", "-m7qP5pd9xQ", "13_ulJahCIA", "1Ptzf4q0f-0", "1joTeMnRzns",
  "2dy78GzXYmI", "3JxtXPL1IkQ", "3ZK9KNnVUuE", "3tsSZqYuNlQ", "3u9MuBy1MA8",
  "433JzW9eKY0", "4gqaftd-Wno", "4vFmVzr2fyM", "58ygYoOz_y4", "69XENhu2ZLQ",
  "6NqxW-978Y4", "879bcwYfPKg", "9Bu4B6Vjcns", "9Kc2cyKRb7Q", "BVxlxR_CRKc",
  "DVo5UwG7zSU", "DWEWlJZtEUY", "E4wm7LWDHGA", "Hef2F2YkWBY", "IdynLiO1-Dk",
  "IsYjN2K7zkw", "JbdzrKKP6Qw", "K-FR4hVqPRc", "KfAy2GJmw0I", "KkDAblY2_qM",
  "KnAVcVZXizM", "LgtyB5yGwk0", "NEHleVfNaZQ", "NrwwmOnYfUk", "P8DqRIRCrPE",
  "PExvD8hVBlQ", "PYQ-HQhlDFU", "Pa63ewjV_Ig", "PfB7avwrrAs", "QBQx_zq-m6w",
  "STDiMaj-5hE", "THQYuflaSYU", "VJFGHtAWCWQ", "VcvxRWe8mkI", "Wv1lnqe9b94",
  "ZUQlSJj1fAE", "bM1w0WL-N4I", "bxIgQU1I9RE", "dmVpaBDXIqI", "etwKYRii-PQ",
  "gY-Qb8YOP1A", "ga8O04wMf40", "kGZHDLwl_5E", "kW0yqcZoiMs", "mGz7jWVNDqw",
  "metF5HqeBy0", "oOh-g3OiCWo", "oSLYs1TB22A", "pipzmvZqiuU", "rEGK16dni-8",
  "skn_frmGPg4", "ud2cfUj3zzk", "udU_zSYwp38", "yypqTjCPpfs",
  // Reals Bet — 4 vídeos
  "4YAsshDgYrE", "SB9TvZa4G-A", "daS4IjfpigA", "l5rExGkiRTo",
  // Serasa — 12 vídeos
  "1-VmKHjpzfs", "9xypUfGo5nE", "FK1GiTPrnt4", "ISe7rscHKVw", "LJs7g6_08vs",
  "Tu1D2ugM_mA", "aJYINzKnweI", "cfWFu7zlyFQ", "gbVcmDSMZ90", "iBLVYhc1lNQ",
  "rprRW3ReCoo", "uqw2XmN7Vjw",
  // Softys Kitchen — 8 vídeos
  "1PnTyixd9VM", "B_2bS-q02n8", "Nj75nnQPwtE", "SifzvaTS70Y", "kt4bPfBPMYw",
  "lx8l6P-GmEI", "lyrgIE4SHbM", "nqgNfNBQ4mc",
  // Soldiers Nutrition — 100 vídeos
  "-9l2tGe_1hs", "1LFe5LdlON8", "1lSjmUXBiAc", "2KA7xwBr1D4", "2X25AaaKFuw",
  "35LPgKD1boM", "44Ewt3Ca-VE", "48tcVAUHWQw", "6AJtMY_J2nE", "6KxaueKb_zc",
  "6vif4bpsC1U", "7S92V-YFi_Q", "7pvCcQZsez4", "7rRFs9geI50", "860B_SrEhkk",
  "8kdCskFzAsk", "8yoJXviw4i4", "9mWoBI4gq9U", "AdFQAPLVVFo", "AqVWbTiCiCs",
  "BZy6jB2r5pY", "CVVdJetIjVk", "D3ndPDIEwQ0", "DhLTs4AGi-8", "EYHTgYp1Umg",
  "ElRGkVwd7ts", "FdtGaoMJfq8", "FoHBGD6Fhok", "Jcpy7kJwQTM", "KZroIhBn2tE",
  "ML1ukiLzuzA", "Mbojsdmolac", "O72nhv6J6SY", "OuHLFkBeXoE", "PKpjAHDR4yU",
  "Ph6IPxIDLLw", "PqmGzcPrixw", "Qa3xcRYRV_o", "RKgkpnGdkOM", "RYT7zCn32dU",
  "Rh9au-MNS-8", "S7eCNcNnqpw", "Ty9WguB2QLY", "VNMPOTf5reY", "VtdzPWuFX0w",
  "WcIZ0SyAeZA", "WuBWnN4t7to", "Y_zMlbARUG8", "ZhV0ww47bk4", "_0dUiLv4qbQ",
  "_QSbkxU6xVQ", "_TCqHcgqZdI", "_XOpG3DeS0E", "_tXUJVjclUs", "aaEhGNY_sQU",
  "aoAy0_wMQGA", "b73JXIya8cY", "c-gHr8KRzyw", "d46xwRo3Tjw", "dKUhat5biSg",
  "dVpzzASuG4Y", "dg09dXXLVGU", "dzj3ngFJmK0", "e4Z1z0q2KDw", "eOt6VXZns4s",
  "eWCYoHhu57Y", "ej84rrYAzZA", "ev8_gDjqR4g", "fCEIr6KWItA", "gHgW5exW-6k",
  "gaw6A7pmmBc", "hnbTssGw-Hs", "i6tnNyhzK-Q", "igqbOIAN1s4", "j0Eh-m6qmPg",
  "jDgIq-75EvQ", "jRCZI9vI4TY", "jpXsc0H4QVA", "kGNkZJq9GUc", "khg29vLriUc",
  "m6DhIZuCuLs", "mD25X1GMypY", "mlVp5VuIlF0", "nhuMdmF98zA", "nxw8GzVxhZw",
  "pM1HCsq2pZw", "qb2jJbX8j3w", "sIuPMWH3Iek", "s_vau70jTYY", "sd6R4k0kiBM",
  "t7ukjsCZY6M", "v962tIyJ3VU", "vO0ZCGvncRI", "vQDcssK0ohA", "vpKD1pOlHDc",
  "w8m4f5H439w", "wNll1WXo_EY", "wjr5-3z3hpI", "x7UEgPPzGmc", "xTpNvOQOkPU",
  // Sorriso — 2 vídeos
  "2k59DKam2Ak", "75A3rMytAQE",
  // Tramontina — 2 vídeos
  "9cN0JeeCHgc", "RMPKvAVqwJ8",
  // Uber — 6 vídeos
  "MvX5EXOkXqg", "P6SkAXCI41g", "Y7AiWpRCHcA", "ZT8eawnV8p4", "ntZ5FZcphzM",
  "zTDNCe8lSjs",
  // Vans — 4 vídeos
  "GMGoiJaMvo4", "HoHtVzNKMMY", "IV1yjTzWiUI", "UMCTBg0Aog0",
  // Veloe — 1 vídeo
  "mV13Vf1yRzg",
]);

function htmlLiteYouTube(id) {
  return `<lite-youtube videoid="${escapeHTML(id)}" params="${PARAMS_YT}" style="width:100%;height:100%;"></lite-youtube>`;
}

// Ponto único para pôr um vídeo do YouTube no player: decide entre o arquivo
// 1080p e o embed, e acerta a moldura. Devolve true quando montou o arquivo.
function montarVideoYouTube(container, id, { autoplay = false } = {}) {
  if (!VIDEOS_1080.has(id)) {
    container.innerHTML = htmlLiteYouTube(id);
    marcarProporcaoYouTube(container, id);
    return false;
  }
  // #t=0.1 faz o navegador mostrar o primeiro quadro como capa (o iOS deixa o
  // <video> preto até o play sem isso). Sem tarja aqui: o original do ClickUp é
  // 9:16 de verdade, então a moldura sai da proporção do CONTEÚDO, não da do
  // embed — e ajustarProporcaoLocal confirma quando os metadados chegam.
  const src = `${BASE_VIDEOS_1080}${encodeURIComponent(id)}.mp4#t=0.1`;
  container.innerHTML = `<video controls playsinline ${autoplay ? 'autoplay ' : ''}preload="metadata" style="width:100%;height:100%;object-fit:contain;background:#000"><source src="${src}" type="video/mp4">Seu navegador não suporta vídeo.</video>`;
  const proporcao = proporcaoConteudoYT(id);
  marcarProporcao(container, VIDEOS_YT_VERTICAIS.has(id) || (proporcao !== null && proporcao < 1));
  ajustarProporcaoLocal(container);

  // Rede de segurança: arquivo que não carrega (apagado, release fora do ar)
  // volta para o YouTube em vez de deixar um player preto.
  const video = container.querySelector('video');
  video.querySelector('source').addEventListener('error', () => {
    if (!container.contains(video)) return;
    const tarja = container.querySelector('.modal__video-talent');
    video.replaceWith(document.createRange().createContextualFragment(htmlLiteYouTube(id)));
    marcarProporcaoYouTube(container, id);
    if (tarja) container.appendChild(tarja);
  }, { once: true });
  return true;
}

// Vídeo que só existe nos Releases, sem cópia no YouTube: `arquivo` é o nome do
// mp4 (o id do card no ClickUp). Aqui não há embed para onde voltar, então a
// falha vira um aviso em vez de um player preto.
function urlVideoArquivo(arquivo) {
  return `${BASE_VIDEOS_1080}${encodeURIComponent(arquivo)}.mp4`;
}

function montarVideoArquivo(container, { arquivo, horizontal }, { autoplay = false } = {}) {
  container.innerHTML = `<video controls playsinline ${autoplay ? 'autoplay ' : ''}preload="metadata" style="width:100%;height:100%;object-fit:contain;background:#000"><source src="${urlVideoArquivo(arquivo)}#t=0.1" type="video/mp4">Seu navegador não suporta vídeo.</video>`;
  // Quase todos são 9:16; os 16:9 trazem `horizontal: true`. Não dá para deixar
  // só com ajustarProporcaoLocal: no celular expandirPlayer decide a orientação
  // da tela no mesmo clique, antes de os metadados chegarem.
  marcarProporcao(container, !horizontal);
  ajustarProporcaoLocal(container);

  const video = container.querySelector('video');
  video.querySelector('source').addEventListener('error', () => {
    if (!container.contains(video)) return;
    sairTelaCheia();
    const aviso = document.createElement('p');
    aviso.className = 'modal__video-erro';
    aviso.setAttribute('role', 'status');
    aviso.textContent = 'Este vídeo não carregou. Verifique a conexão e tente de novo em instantes.';
    video.replaceWith(aviso);
  }, { once: true });
}

function marcarProporcao(container, ehVertical) {
  container.classList.toggle('modal__video--vertical', !!ehVertical);
  // Trocar de vídeo dentro do mesmo modal precisa limpar a moldura do Instagram,
  // senão um post vertical deixa a moldura 4:5 para o vídeo seguinte.
  container.classList.remove('modal__video--ig-alto');
  // Mesmo motivo: o container é reaproveitado, e a compensação de tarja do vídeo
  // anterior ampliaria o próximo — que pode não ter tarja nenhuma.
  container.classList.remove('modal__video--preenche');
  container.style.removeProperty('--conteudo-ratio');
}

// Ponto único para vídeo do YouTube: resolve a moldura (VIDEOS_YT_VERTICAIS) e a
// tarja gravada dentro dela (VIDEOS_YT_TARJA), que são coisas diferentes e podem
// valer para o mesmo vídeo.
function marcarProporcaoYouTube(container, id) {
  marcarProporcao(container, VIDEOS_YT_VERTICAIS.has(id));
  const proporcao = proporcaoConteudoYT(id);
  if (!proporcao) return;
  container.style.setProperty('--conteudo-ratio', String(proporcao));
  container.classList.add('modal__video--preenche');
}

// Vertical aqui é o CONTEÚDO, não a moldura — e a diferença é justamente o caso
// da tarja gravada: moldura 16:9, conteúdo 9:16. Quem tem proporção medida decide
// por ela; o resto cai na moldura, como sempre foi. Orientação e dica de girar
// precisam da mesma resposta, senão o player trava em paisagem um vídeo em pé.
function conteudoEhVertical(container) {
  const medida = parseFloat(container.style.getPropertyValue('--conteudo-ratio'));
  if (Number.isFinite(medida)) return medida < 1;
  return container.classList.contains('modal__video--vertical');
}

function marcarProporcaoInstagram(container, ehAlto) {
  container.classList.remove('modal__video--vertical');
  container.classList.toggle('modal__video--ig-alto', !!ehAlto);
}

// Rede de segurança para mp4 fora da lista acima (vídeo novo, lista desatualizada):
// o <video> conhece as próprias dimensões assim que os metadados chegam.
function ajustarProporcaoLocal(container) {
  const video = container.querySelector('video');
  if (!video) return;
  const aplicar = () => {
    // O player é reaproveitado entre projetos. Se os metadados demoram e o
    // usuário já abriu outro vídeo, este evento chega para um <video> que foi
    // descartado — aplicar a proporção dele deformaria o que está na tela.
    if (!container.contains(video)) return;
    if (video.videoWidth && video.videoHeight) {
      marcarProporcao(container, video.videoHeight > video.videoWidth);
    }
  };
  if (video.readyState >= 1) aplicar();
  else video.addEventListener('loadedmetadata', aplicar, { once: true });
}

// A CSP (media-src) só libera o próprio site e os Releases do GitHub usados por
// VIDEOS_1080, então um `url` de outro domínio só renderiza um player vazio.
// Melhor omiti-lo até ser re-hospedado.
function videoReproduzivel(v) {
  if (!v) return false;
  if (v.youtubeId || v.arquivo) return true;
  if (v.instagramUrl) return !!urlEmbedInstagram(v.instagramUrl);
  if (!v.url) return false;
  return !/^https?:\/\//i.test(v.url) || v.url.startsWith(location.origin);
}

// ----------------------------------------
// Sub-marcas
// ----------------------------------------
// A Nestlé é uma marca-guarda-chuva: os vídeos dela pertencem a produtos com
// identidade própria. Quando um vídeo traz `submarca`, a lista de Produções
// deixa de ser uma fileira única e passa a agrupar por produto, com a logo
// dele no topo do bloco. Por ora só a Nestlé usa isso.
const SUBMARCAS = {
  'Kit Kat': { logo: 'assets/logos/kitkat.webp', altura: 62 },
  'Nutren': { logo: 'assets/logos/nutren.webp', altura: 30 },
  'Nescau': { logo: 'assets/logos/nescau.webp', altura: 72 }
};

// Preserva a ordem em que as sub-marcas aparecem no array de vídeos.
function agruparPorSubmarca(videos) {
  const grupos = [];
  videos.forEach((v, i) => {
    const nome = v.submarca || '';
    let grupo = grupos.find(g => g.nome === nome);
    if (!grupo) {
      grupo = { nome, videos: [] };
      grupos.push(grupo);
    }
    grupo.videos.push({ video: v, indice: i });
  });
  return grupos;
}

// ----------------------------------------
// Tela cheia do player
// ----------------------------------------
// Num celular em retrato o player do modal tem a largura da tela menos o padding
// e altura derivada da proporção: um 16:9 fica com ~200px de altura e o vídeo
// abre pequeno demais. Ao tocar para dar play, promovemos o player a tela cheia.
// Três caminhos, do melhor para o mais compatível:
//   1. mp4 local no iPhone → player nativo do <video> (webkitEnterFullscreen),
//      que já gira sozinho conforme a proporção do vídeo;
//   2. Fullscreen API no container + travar a orientação (só o Android costuma
//      permitir o lock, e é justamente onde ele faz mais diferença);
//   3. .player-cinema — overlay fixo em CSS. É o plano B obrigatório porque o
//      Safari do iPhone não concede fullscreen a <iframe>, e ainda assim o
//      vídeo passa a ocupar a tela toda (e a preencher de verdade ao girar).
let playerCinema = null;      // container atualmente em modo cinema
let botaoSairCinema = null;

function ehTelaDeToque() {
  return window.matchMedia('(pointer: coarse)').matches ||
         window.matchMedia('(max-width: 1024px)').matches;
}

function emTelaCheiaNativa() {
  return !!(document.fullscreenElement || document.webkitFullscreenElement);
}

// Rejeita onde o lock não é permitido (iOS não implementa) — quem chama usa isso
// para decidir se mostra a dica de girar o aparelho.
function orientarTela(vertical) {
  const so = window.screen && screen.orientation;
  if (!so || typeof so.lock !== 'function') return Promise.reject();
  return so.lock(vertical ? 'portrait' : 'landscape');
}

function liberarOrientacao() {
  const so = window.screen && screen.orientation;
  if (!so || typeof so.unlock !== 'function') return;
  try { so.unlock(); } catch (e) { /* nem todo navegador implementa */ }
}

function expandirPlayer(container) {
  if (!container || !ehTelaDeToque()) return;
  if (playerCinema === container || emTelaCheiaNativa()) return;
  // Projeto de fotografia mostra um <img> neste mesmo container: nada a expandir.
  if (!container.querySelector('lite-youtube, iframe, video')) return;

  const vertical = conteudoEhVertical(container);
  const videoLocal = container.querySelector('video');

  // readyState 0 = metadados ainda não chegaram, e aí o iOS lança
  // InvalidStateError em vez de abrir o player.
  if (videoLocal && !videoLocal.requestFullscreen && videoLocal.readyState >= 1 &&
      typeof videoLocal.webkitEnterFullscreen === 'function') {
    try {
      videoLocal.webkitEnterFullscreen();
      return;
    } catch (e) { /* segue para os caminhos abaixo */ }
  }

  const pedirTelaCheia = container.requestFullscreen || container.webkitRequestFullscreen;
  if (!pedirTelaCheia) {
    entrarModoCinema(container);
    return;
  }
  // O gesto do usuário ainda vale aqui: é o mesmo clique que ativou o player e
  // borbulhou até este handler.
  Promise.resolve()
    .then(() => pedirTelaCheia.call(container))
    // O catch é interno de propósito: falhar em girar a tela não é motivo para
    // cair no modo cinema — a tela cheia nativa já foi concedida.
    .then(() => orientarTela(vertical).catch(() => {}))
    // A dica de girar depende do estado real da tela, não do resultado do lock:
    // há navegador em que lock('landscape') resolve sem girar coisa alguma. O
    // atraso dá tempo de a orientação efetivar antes da checagem.
    .then(() => { setTimeout(() => mostrarDicaGirar(container), 400); })
    .catch(() => entrarModoCinema(container));
}

// position:fixed não se resolve contra a viewport quando algum ancestral cria um
// containing block — e o .modal__content tem transform (a animação de entrada).
// Sem neutralizar, o overlay do modo cinema herda a caixa do modal inteiro e
// vira uma tarja de milhares de pixels de altura em vez de cobrir a tela.
// Valor "neutro" por propriedade: o que faz o ancestral parar de criar o
// containing block (will-change volta para auto, não para none).
const PROPS_CONTAINING_BLOCK = {
  transform: 'none',
  filter: 'none',
  perspective: 'none',
  backdropFilter: 'none',
  contain: 'none',
  willChange: 'auto'
};
let ancestraisNeutralizados = [];

function neutralizarAncestrais(el) {
  restaurarAncestrais();
  for (let no = el.parentElement; no && no !== document.body; no = no.parentElement) {
    const estilo = getComputedStyle(no);
    Object.keys(PROPS_CONTAINING_BLOCK).forEach(prop => {
      const neutro = PROPS_CONTAINING_BLOCK[prop];
      if (!estilo[prop] || estilo[prop] === neutro) return;
      ancestraisNeutralizados.push({ no, prop, anterior: no.style[prop] });
      no.style[prop] = neutro;
    });
  }
}

function restaurarAncestrais() {
  ancestraisNeutralizados.forEach(({ no, prop, anterior }) => { no.style[prop] = anterior; });
  ancestraisNeutralizados = [];
}

function entrarModoCinema(container) {
  if (playerCinema) sairModoCinema();
  playerCinema = container;
  neutralizarAncestrais(container);
  container.classList.add('player-cinema');
  document.body.style.overflow = 'hidden';

  if (!botaoSairCinema) {
    botaoSairCinema = document.createElement('button');
    botaoSairCinema.type = 'button';
    botaoSairCinema.className = 'player-cinema-sair';
    botaoSairCinema.setAttribute('aria-label', 'Sair da tela cheia');
    botaoSairCinema.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';
    botaoSairCinema.addEventListener('click', sairModoCinema);
  }
  // No <body>, não dentro do container: trocar de vídeo reescreve o innerHTML
  // dele e levaria o botão embora.
  document.body.appendChild(botaoSairCinema);
  mostrarDicaGirar(container);
}

function sairModoCinema() {
  if (!playerCinema) return;
  playerCinema.classList.remove('player-cinema');
  playerCinema = null;
  restaurarAncestrais();
  esconderDicaGirar();
  if (botaoSairCinema && botaoSairCinema.parentNode) botaoSairCinema.remove();
  // O modal também trava a rolagem: só devolver se ele não estiver aberto.
  if (!modal.classList.contains('active')) document.body.style.overflow = '';
}

function sairTelaCheia() {
  sairModoCinema();
  esconderDicaGirar();
  if (emTelaCheiaNativa()) {
    const sair = document.exitFullscreen || document.webkitExitFullscreen;
    if (sair) {
      try { sair.call(document); } catch (e) { /* já saiu */ }
    }
  }
}

let telaCheiaAnterior = null;
document.addEventListener('fullscreenchange', () => {
  const atual = document.fullscreenElement;
  const anterior = telaCheiaAnterior;
  telaCheiaAnterior = atual;
  if (!atual) {
    liberarOrientacao();
    esconderDicaGirar();
    return;
  }
  // Quem está em tela cheia é o container, e o botão nativo do <video> não sabe
  // disso: em vez de sair, ele põe o vídeo em tela cheia por cima, e o toque
  // seguinte só volta para o container. Sem isto o botão nunca devolve ao modal.
  // São duas saídas porque cada exitFullscreen desfaz um nível só.
  if (atual.tagName === 'VIDEO' && anterior && anterior !== atual && anterior.contains(atual)) {
    document.exitFullscreen().then(() => document.exitFullscreen()).catch(() => {});
  }
});

// ----------------------------------------
// Dica "gire o celular"
// ----------------------------------------
// Vídeo horizontal em tela cheia com o aparelho em retrato ainda sobra tarja em
// cima e embaixo, e girar praticamente dobra o tamanho da imagem. Onde o lock de
// orientação funciona (Android) o giro já aconteceu sozinho e a dica nem
// aparece; ela existe para o iPhone, que não implementa o lock.
const DICA_GIRAR_MS = 4500;
let dicaGirar = null;
let dicaGirarTimer = null;

function mostrarDicaGirar(container) {
  if (!container || conteudoEhVertical(container)) return;
  if (!window.matchMedia('(orientation: portrait)').matches) return;
  // Chamada com atraso no caminho nativo: o usuário pode já ter saído da tela
  // cheia, e aí a dica ficaria pendurada sobre o modal normal.
  if (!emTelaCheiaNativa() && playerCinema !== container) return;

  if (!dicaGirar) {
    dicaGirar = document.createElement('div');
    dicaGirar.className = 'player-dica-girar';
    // role=status para o leitor de tela anunciar sem roubar o foco do player.
    dicaGirar.setAttribute('role', 'status');
    dicaGirar.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 9a8 8 0 0 1 13-3l2 2"/><path d="M19 4v4h-4"/>' +
      '<path d="M20 15a8 8 0 0 1-13 3l-2-2"/><path d="M5 20v-4h4"/></svg>' +
      '<span>Gire o celular para ampliar</span>';
  }
  // Dentro do container porque no fullscreen nativo só o que está dentro do
  // elemento em tela cheia é renderizado.
  container.appendChild(dicaGirar);

  if (dicaGirarTimer) clearTimeout(dicaGirarTimer);
  dicaGirarTimer = setTimeout(esconderDicaGirar, DICA_GIRAR_MS);
}

function esconderDicaGirar() {
  if (dicaGirarTimer) {
    clearTimeout(dicaGirarTimer);
    dicaGirarTimer = null;
  }
  if (dicaGirar && dicaGirar.parentNode) dicaGirar.remove();
}

// Girou: a dica cumpriu o papel. Não reaparece se voltar para retrato — insistir
// depois de já ter sido lida vira estorvo em cima do vídeo.
const mqRetrato = window.matchMedia('(orientation: portrait)');
const aoGirar = () => { if (!mqRetrato.matches) esconderDicaGirar(); };
if (typeof mqRetrato.addEventListener === 'function') mqRetrato.addEventListener('change', aoGirar);
else if (typeof mqRetrato.addListener === 'function') mqRetrato.addListener(aoGirar);

function openModal(id) {
  const p = projetos.find(x => x.id === id);
  if (!p) return;

  document.getElementById('modalCategoria').textContent = p.categoriaLabel;
  document.getElementById('modalTitulo').textContent = p.nome;
  document.getElementById('modalDescricao').textContent = p.descricao;

  const videoEl = document.getElementById('modalVideo');
  // Filter videos based on active filter
  const allVideos = p.videos && p.videos.length > 0 ? p.videos.filter(videoReproduzivel) : [];
  const displayVideos = activeFilter === 'direcao' && allVideos.length > 0
    ? allVideos.filter(v => v.direcao)
    : allVideos;
  const hasVideos = displayVideos.length > 0;

  marcarProporcao(videoEl, false);

  if (p.videoId && !p.videoId.startsWith('VIDEO_ID') && p.videoId !== '') {
    videoEl.style.display = '';
    montarVideoYouTube(videoEl, p.videoId);
  } else if (hasVideos) {
    videoEl.style.display = '';
    if (displayVideos[0].youtubeId) {
      montarVideoYouTube(videoEl, displayVideos[0].youtubeId);
    } else if (displayVideos[0].arquivo) {
      montarVideoArquivo(videoEl, displayVideos[0]);
    } else if (displayVideos[0].instagramUrl) {
      videoEl.innerHTML = htmlEmbedInstagram(displayVideos[0].instagramUrl);
      marcarProporcaoInstagram(videoEl, POSTS_IG_ALTOS.has(codigoInstagram(displayVideos[0].instagramUrl)));
    } else {
      videoEl.innerHTML = `<video controls playsinline preload="metadata" style="width:100%;height:100%;object-fit:contain;background:#000"><source src="${sanitizeURL(displayVideos[0].url)}" type="video/mp4">Seu navegador não suporta vídeo.</video>`;
      marcarProporcao(videoEl, VIDEOS_LOCAIS_VERTICAIS.has(displayVideos[0].url));
      ajustarProporcaoLocal(videoEl);
    }
    if (displayVideos[0].talento) {
      videoEl.insertAdjacentHTML('beforeend', `<div class="modal__video-talent">${escapeHTML(displayVideos[0].talento)}</div>`);
    }
  } else if (p.galeria && p.galeria.length > 0) {
    // Photography project: show hero image instead of video placeholder
    videoEl.style.display = '';
    videoEl.innerHTML = `<img src="${sanitizeURL(p.galeria[0])}" alt="${escapeHTML(p.nome)}" style="width:100%;height:100%;object-fit:cover;">`;
  } else {
    // Sem mídia exibível: esconder o container em vez de deixar um bloco vazio
    videoEl.style.display = 'none';
    videoEl.innerHTML = '';
  }

  const fichaEl = document.getElementById('modalFicha');
  fichaEl.innerHTML = Object.entries(p.ficha).map(([k, v]) => `<div><dt>${escapeHTML(k)}</dt><dd>${escapeHTML(v)}</dd></div>`).join('');

  // Social/link buttons
  const existingLinks = document.querySelectorAll('.modal__link-btn');
  existingLinks.forEach(el => el.remove());

  const linksContainer = document.createElement('div');
  linksContainer.className = 'modal__link-btn modal__links-row';

  // SVG icons
  const icons = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.13C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    spotify: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 15c3.5-1 7-1 10 1"/><path d="M7 12c4.5-1.5 9-1.5 13 1"/><path d="M6 9c5.5-2 11.5-2 16 1"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    website: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
  };

  function addSocialBtn(url, icon, label) {
    const btn = document.createElement('a');
    btn.href = url;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.className = 'modal__social-btn';
    btn.innerHTML = `${icon}<span>${label}</span>`;
    linksContainer.appendChild(btn);
  }

  if (p.instagram) {
    const handle = p.instagram.replace(/\/$/, '').split('/').pop();
    addSocialBtn(p.instagram, icons.instagram, '@' + handle);
  }
  if (p.instagram2) {
    const handle2 = p.instagram2.replace(/\/$/, '').split('/').pop();
    addSocialBtn(p.instagram2, icons.instagram, '@' + handle2);
  }
  if (p.youtube) {
    addSocialBtn(p.youtube, icons.youtube, 'YouTube');
  }
  if (p.youtubeVideo) {
    addSocialBtn(p.youtubeVideo, icons.youtube, 'Assistir Filme');
  }
  if (p.tiktok) {
    const handle = p.tiktok.replace(/\/$/, '').split('/').pop();
    addSocialBtn(p.tiktok, icons.tiktok, handle);
  }
  if (p.facebook) {
    addSocialBtn(p.facebook, icons.facebook, 'Facebook');
  }
  if (p.spotify) {
    addSocialBtn(p.spotify, icons.spotify, 'Spotify');
  }
  if (p.linkedin) {
    addSocialBtn(p.linkedin, icons.linkedin, 'LinkedIn');
  }
  if (p.website) {
    try {
      const domain = new URL(p.website).hostname.replace('www.', '');
      addSocialBtn(p.website, icons.website, domain);
    } catch (e) {
      addSocialBtn(p.website, icons.website, 'Website');
    }
  }
  if (p.website2) {
    try {
      const domain2 = new URL(p.website2).hostname.replace('www.', '');
      addSocialBtn(p.website2, icons.website, domain2);
    } catch (e) {
      addSocialBtn(p.website2, icons.website, 'Website');
    }
  }

  if (linksContainer.children.length > 0) {
    fichaEl.parentNode.insertBefore(linksContainer, fichaEl.nextSibling);
  }

  // Video gallery
  const galeriaEl = document.getElementById('galeriaGrid');
  galeriaEl.innerHTML = '';
  galeriaEl.classList.remove('modal__galeria-grid--photos');

  if (hasVideos && displayVideos.length > 1) {
    const videoGaleriaTitle = document.getElementById('galeriaTitle');
    if (videoGaleriaTitle) videoGaleriaTitle.textContent = `Produções (${displayVideos.length})`;

    const criarCardVideo = (v, i) => {
      const card = document.createElement('div');
      card.className = 'modal__video-card' + (i === 0 ? ' active' : '');
      card.innerHTML = `
        <div class="modal__video-card-play">
          <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
        </div>
        <span class="modal__video-card-talent">${escapeHTML(v.talento || 'Vídeo ' + (i + 1))}</span>
      `;
      card.addEventListener('click', () => {
        if (v.youtubeId) {
          // O clique no card é o gesto do usuário: o arquivo 1080p já pode
          // começar sozinho, com som.
          montarVideoYouTube(videoEl, v.youtubeId, { autoplay: true });
        } else if (v.arquivo) {
          montarVideoArquivo(videoEl, v, { autoplay: true });
        } else if (v.instagramUrl) {
          videoEl.innerHTML = htmlEmbedInstagram(v.instagramUrl);
          marcarProporcaoInstagram(videoEl, POSTS_IG_ALTOS.has(codigoInstagram(v.instagramUrl)));
        } else {
          videoEl.innerHTML = `<video controls autoplay playsinline preload="metadata" style="width:100%;height:100%;object-fit:contain;background:#000"><source src="${sanitizeURL(v.url)}" type="video/mp4">Seu navegador não suporta vídeo.</video>`;
          marcarProporcao(videoEl, VIDEOS_LOCAIS_VERTICAIS.has(v.url));
          ajustarProporcaoLocal(videoEl);
        }
        if (v.talento) {
          videoEl.insertAdjacentHTML('beforeend', `<div class="modal__video-talent">${escapeHTML(v.talento)}</div>`);
        }
        // Autoplay imediato no card click (gesto do usuario ja existe)
        if (v.youtubeId) {
          const lyt = videoEl.querySelector('lite-youtube');
          if (lyt && typeof lyt.activate === 'function') {
            // prepararPlayerYT junto do activate, não depois do rAF: o iframe só
            // nasce no activate(), e chamado antes ele não achava player nenhum —
            // a legenda dos vídeos trocados pelos cards nunca era desligada.
            requestAnimationFrame(() => {
              lyt.activate();
              prepararPlayerYT(videoEl);
            });
          }
        }
        // Trocar de vídeo pelos cards também abre em tela cheia — o clique no
        // card é o gesto que o navegador exige.
        expandirPlayer(videoEl);
        galeriaEl.querySelectorAll('.modal__video-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        // Quem rola é o .modal (overflow-y:auto); o .modal__content não tem
        // scroll próprio, então chamar scrollTo nele não fazia nada.
        modal.scrollTo({ top: 0, behavior: 'smooth' });
      });
      return card;
    };

    const grupos = agruparPorSubmarca(displayVideos);
    const temSubmarca = grupos.some(g => g.nome);

    if (temSubmarca) {
      // Cada produto vira um bloco com a logo no topo e os próprios vídeos
      // dentro dele. Vídeo sem `submarca` cai num bloco sem cabeçalho, para
      // nunca sumir da lista caso o dado venha incompleto.
      grupos.forEach(grupo => {
        const bloco = document.createElement('div');
        bloco.className = 'modal__submarca';
        if (grupo.nome) bloco.dataset.submarca = grupo.nome;

        const meta = SUBMARCAS[grupo.nome];
        if (grupo.nome) {
          const cabecalho = document.createElement('div');
          cabecalho.className = 'modal__submarca-header';
          // A altura vai como custom property (e não como max-height inline) para
          // a media query do mobile ainda conseguir apertar a logo.
          const logo = meta
            ? `<img src="${sanitizeURL(meta.logo)}" alt="${escapeHTML(grupo.nome)}" class="modal__submarca-logo" loading="lazy" decoding="async" style="--submarca-logo-h:${Number(meta.altura)}px">`
            : `<span class="modal__submarca-nome">${escapeHTML(grupo.nome)}</span>`;
          cabecalho.innerHTML = `${logo}<span class="modal__submarca-count">${grupo.videos.length} ${grupo.videos.length === 1 ? 'vídeo' : 'vídeos'}</span>`;
          bloco.appendChild(cabecalho);
        }

        const lista = document.createElement('div');
        lista.className = 'modal__submarca-videos';
        grupo.videos.forEach(({ video, indice }) => lista.appendChild(criarCardVideo(video, indice)));
        bloco.appendChild(lista);

        galeriaEl.appendChild(bloco);
      });
    } else {
      displayVideos.forEach((v, i) => galeriaEl.appendChild(criarCardVideo(v, i)));
    }

    // Append gallery images after video cards if project has both
    if (p.galeria && p.galeria.length > 0) {
      const totalItems = displayVideos.length + p.galeria.length;
      if (videoGaleriaTitle) videoGaleriaTitle.textContent = `Produções e Galeria (${totalItems})`;
      p.galeria.forEach((src, i) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = p.nome;
        img.loading = 'lazy';
        img.style.cssText = 'width:100%;border-radius:8px;cursor:pointer;';
        img.onerror = function() { this.alt = 'Imagem indisponível'; this.style.opacity = '0.3'; };
        tornarFotoAcessivel(img, p.galeria, i, p.nome);
        galeriaEl.appendChild(img);
      });
    }
  } else {
    // Image gallery for non-video projects
    const galeriaList = p.galeria || [];
    const galeriaTitle = document.getElementById('galeriaTitle');
    if (galeriaTitle) {
      galeriaTitle.textContent = `Galeria (${galeriaList.length})`;
      // Não anunciar uma galeria vazia
      galeriaTitle.style.display = galeriaList.length ? '' : 'none';
    }

    // Use photo-optimized grid for photography projects
    if (p.categoria === 'fotografia' && galeriaList.length > 3) {
      galeriaEl.classList.add('modal__galeria-grid--photos');
    } else {
      galeriaEl.classList.remove('modal__galeria-grid--photos');
    }

    galeriaList.forEach((src, i) => {
      const img = document.createElement('img');
      img.src = sanitizeURL(src);
      img.alt = escapeHTML(p.nome);
      img.loading = 'lazy';
      img.style.cursor = 'pointer';
      img.onerror = function() { this.alt = 'Imagem indisponível'; this.style.opacity = '0.3'; };
      tornarFotoAcessivel(img, galeriaList, i, p.nome);
      galeriaEl.appendChild(img);
    });

    // YouTube videos in gallery
    if (p.youtubeGaleria && p.youtubeGaleria.length > 0) {
      if (galeriaTitle) galeriaTitle.textContent = `Galeria (${galeriaList.length + p.youtubeGaleria.length})`;
      p.youtubeGaleria.forEach(vid => {
        const wrapper = document.createElement('a');
        wrapper.href = `https://www.youtube.com/watch?v=${vid}`;
        wrapper.target = '_blank';
        wrapper.rel = 'noopener noreferrer';
        wrapper.style.cssText = 'position:relative;display:block;border-radius:8px;overflow:hidden;cursor:pointer;';
        wrapper.innerHTML = `
          <img src="https://img.youtube.com/vi/${vid}/hqdefault.jpg" alt="Vídeo" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;">
          <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:60px;height:60px;background:rgba(255,0,0,0.85);border-radius:12px;display:flex;align-items:center;justify-content:center;">
            <svg viewBox="0 0 24 24" fill="white" width="28" height="28"><polygon points="6,3 20,12 6,21"/></svg>
          </div>`;
        galeriaEl.appendChild(wrapper);
      });
    }

    // YouTube playlist in gallery
    if (p.youtubePlaylist) {
      const wrapper = document.createElement('a');
      wrapper.href = `https://www.youtube.com/playlist?list=${p.youtubePlaylist}`;
      wrapper.target = '_blank';
      wrapper.rel = 'noopener';
      wrapper.style.cssText = 'position:relative;display:block;border-radius:8px;overflow:hidden;cursor:pointer;grid-column:1/-1;';
      wrapper.innerHTML = `
        <img src="assets/projetos/linha-producoes/capa.avif" alt="Playlist" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;">
        <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:10px;background:rgba(255,0,0,0.85);border-radius:12px;padding:12px 20px;">
          <svg viewBox="0 0 24 24" fill="white" width="28" height="28"><polygon points="6,3 20,12 6,21"/></svg>
          <span style="color:white;font-weight:600;font-size:14px;">Assistir Playlist Completa</span>
        </div>`;
      galeriaEl.appendChild(wrapper);
    }
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Focus trap: move focus into modal
  const closeBtn = document.getElementById('modalClose');
  if (closeBtn) closeBtn.focus();
}

let lastFocusedElement = null;

function openModalWithFocus(id) {
  lastFocusedElement = document.activeElement;
  // P3.7: pushState para modal compartilhável + integração com View Transitions (P3.5)
  if (location.hash !== `#projeto-${id}`) {
    history.pushState({ modalId: id }, '', `#projeto-${id}`);
  }
  if (document.startViewTransition) {
    const vt = document.startViewTransition(() => openModal(id));
    // O foco definido dentro do callback da view transition não sobrevive ao
    // clique de mouse que abriu o modal — reaplicar depois que ela termina.
    vt.finished.catch(() => {}).then(() => {
      const closeBtn = document.getElementById('modalClose');
      if (closeBtn && modal.classList.contains('active')) closeBtn.focus();
    });
  } else {
    openModal(id);
  }
}

function closeModal() {
  // P3.7: limpar hash quando fechar
  if (location.hash.startsWith('#projeto-')) {
    history.pushState(null, '', location.pathname + location.search);
  }
  sairTelaCheia();
  const doClose = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    document.getElementById('modalVideo').innerHTML = '';
    if (lastFocusedElement) {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };
  if (document.startViewTransition) {
    document.startViewTransition(doClose);
  } else {
    doClose();
  }
}

// P3.7: popstate handler — back/forward navega entre modal e site
window.addEventListener('popstate', (e) => {
  const m = location.hash.match(/^#projeto-(\d+)$/);
  if (m) {
    const id = parseInt(m[1]);
    if (!modal.classList.contains('active')) openModal(id);
  } else if (modal.classList.contains('active')) {
    sairTelaCheia();
    modal.classList.remove('active');
    document.body.style.overflow = '';
    document.getElementById('modalVideo').innerHTML = '';
  }
});

// P3.7: ao load, se hash referenciar projeto, abrir modal
document.addEventListener('DOMContentLoaded', () => {
  const m = location.hash.match(/^#projeto-(\d+)$/);
  if (m) openModal(parseInt(m[1]));
});

items.forEach(item => {
  // Accessibility: make items keyboard-navigable
  item.setAttribute('tabindex', '0');
  item.setAttribute('role', 'button');

  const handleItemClick = () => {
    const itemId = parseInt(item.dataset.id);
    if (!isNaN(itemId)) openModalWithFocus(itemId);
  };
  item.addEventListener('click', handleItemClick);
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleItemClick(); }
  });

  // Hover video preview
  const id = parseInt(item.dataset.id);
  const projeto = projetos.find(x => x.id === id);
  if (!projeto) return;

  const videosOk = (projeto.videos || []).filter(videoReproduzivel);
  const hasVideos = videosOk.length > 0 || projeto.youtubePlaylist || projeto.youtubeGaleria;
  if (!hasVideos || !videosOk.length) return;

  const firstVideo = videosOk[0];
  if (!firstVideo.url && !firstVideo.youtubeId && !firstVideo.arquivo) return;
  // Toque também dispara mouseenter: sem isto o celular baixaria a prévia em
  // 1080p ao mesmo tempo que o player do modal.
  if (firstVideo.arquivo && !window.matchMedia('(hover: hover)').matches) return;

  let hoverVideo = null;
  let hoverTimeout = null;
  const thumb = item.querySelector('.trabalhos__thumb');
  const thumbImg = thumb.querySelector('img');
  const playIcon = thumb.querySelector('.trabalhos__play-icon');

  item.addEventListener('mouseenter', () => {
    if (!hoverVideo) {
      if (firstVideo.youtubeId) {
        // YouTube: iframe com autoplay+mute+loop (loop requer playlist=mesmoId)
        const id = encodeURIComponent(firstVideo.youtubeId);
        hoverVideo = document.createElement('iframe');
        hoverVideo.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&modestbranding=1&playsinline=1&rel=0&disablekb=1&iv_load_policy=3&cc_load_policy=0&enablejsapi=1`;
        hoverVideo.allow = 'autoplay; encrypted-media';
        hoverVideo.setAttribute('frameborder', '0');
        hoverVideo.setAttribute('aria-hidden', 'true');
        hoverVideo.tabIndex = -1;
      } else {
        hoverVideo = document.createElement('video');
        hoverVideo.src = firstVideo.arquivo ? urlVideoArquivo(firstVideo.arquivo) : firstVideo.url;
        hoverVideo.muted = true;
        hoverVideo.loop = true;
        hoverVideo.playsInline = true;
        hoverVideo.preload = 'metadata';
      }
      hoverVideo.className = 'trabalhos__hover-video';
      thumb.insertBefore(hoverVideo, playIcon);
      // A prévia também recebia a legenda automática por cima da capa.
      if (hoverVideo.tagName === 'IFRAME') prepararPlayerYT(thumb, { som: false });
    }
    // iframe YouTube: dimensiona com aspect 16:9 cobrindo o thumb (overflow corta excesso)
    if (hoverVideo.tagName === 'IFRAME') {
      const rect = thumb.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const playerAspect = 16 / 9;
        const cardAspect = rect.width / rect.height;
        let w, h;
        if (cardAspect < playerAspect) {
          h = rect.height;
          w = h * playerAspect;
        } else {
          w = rect.width;
          h = w / playerAspect;
        }
        hoverVideo.style.width = `${w}px`;
        hoverVideo.style.height = `${h}px`;
      }
    }
    hoverTimeout = setTimeout(() => {
      if (hoverVideo.tagName === 'IFRAME') {
        hoverVideo.classList.add('active');
        if (thumbImg) thumbImg.style.opacity = '0';
      } else {
        hoverVideo.currentTime = 0;
        hoverVideo.play().then(() => {
          hoverVideo.classList.add('active');
          if (thumbImg) thumbImg.style.opacity = '0';
        }).catch(() => {
          if (hoverVideo) hoverVideo.classList.remove('active');
          if (thumbImg) thumbImg.style.opacity = '1';
        });
      }
    }, 300);
  });

  item.addEventListener('mouseleave', () => {
    clearTimeout(hoverTimeout);
    if (hoverVideo) {
      if (hoverVideo.tagName === 'VIDEO') {
        hoverVideo.pause();
      }
      hoverVideo.classList.remove('active');
      if (thumbImg) thumbImg.style.opacity = '1';
    }
  });
});

// ----------------------------------------
// Helpers de a11y: status messages + pause bg video (WCAG 4.1.3 / 2.2.2)
// ----------------------------------------
function announceStatus(msg) {
  const el = document.getElementById('liveStatus');
  if (!el) return;
  // Force re-announce mesmo se mensagem repete
  el.textContent = '';
  setTimeout(() => { el.textContent = msg; }, 50);
}

(function setupBgVideoToggle() {
  const btn = document.getElementById('bgVideoToggle');
  const video = document.getElementById('globalBgVideo');
  if (!btn || !video) return;
  const pauseIcon = btn.querySelector('.bg-video-toggle__pause');
  const playIcon = btn.querySelector('.bg-video-toggle__play');
  btn.addEventListener('click', () => {
    if (video.paused) {
      video.play().catch(() => {});
      btn.setAttribute('aria-label', 'Pausar vídeo de fundo');
      btn.setAttribute('aria-pressed', 'false');
      pauseIcon.style.display = '';
      playIcon.style.display = 'none';
      announceStatus('Vídeo de fundo retomado.');
    } else {
      video.pause();
      btn.setAttribute('aria-label', 'Retomar vídeo de fundo');
      btn.setAttribute('aria-pressed', 'true');
      pauseIcon.style.display = 'none';
      playIcon.style.display = '';
      announceStatus('Vídeo de fundo pausado.');
    }
  });
})();

// Focus trap helper — wrappa Tab dentro do container ativo (WCAG 2.1.2)
function trapFocus(container, e) {
  if (e.key !== 'Tab') return;
  const focusables = container.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  // Se o foco escapou do diálogo (ou nunca entrou), traz de volta em vez de
  // deixar o Tab percorrer a página por trás do overlay.
  if (!container.contains(document.activeElement)) {
    (e.shiftKey ? last : first).focus();
    e.preventDefault();
    return;
  }
  if (e.shiftKey && document.activeElement === first) {
    last.focus();
    e.preventDefault();
  } else if (!e.shiftKey && document.activeElement === last) {
    first.focus();
    e.preventDefault();
  }
}

modalClose.addEventListener('click', closeModal);
modal.querySelector('.modal__backdrop').addEventListener('click', closeModal);

// Toque no player → tela cheia. O listener fica no container (que persiste entre
// projetos, ao contrário do conteúdo dele) e recebe por bubbling o mesmo clique
// que o lite-youtube usa para trocar o poster pelo iframe.
const modalVideoEl = document.getElementById('modalVideo');
if (modalVideoEl) {
  modalVideoEl.addEventListener('click', e => {
    // A tarja com o nome do talento fica sobre o player e não dá play.
    if (e.target.closest('.modal__video-talent')) return;
    expandirPlayer(modalVideoEl);
    // Este é o clique que faz o lite-youtube trocar a capa pelo iframe: antes
    // dele não havia player para receber o comando.
    prepararPlayerYT(modalVideoEl);
  });

  // No toque, os controles nativos do <video> ficam com o gesto: o click não sai
  // deles e o listener acima nunca roda. O que chega é o `play`, com o gesto
  // ainda valendo. Captura porque evento de mídia não borbulha.
  let arrastandoBarra = false;
  modalVideoEl.addEventListener('pause', e => {
    // Arrastar a barra com o vídeo tocando pausa e dá play sozinho ao soltar.
    // Nesse pause a busca já começou; no do botão, não.
    arrastandoBarra = e.target.seeking;
  }, true);
  modalVideoEl.addEventListener('play', e => {
    const video = e.target;
    const retomada = arrastandoBarra;
    arrastandoBarra = false;
    // Vídeo trocado pelos cards: a tela cheia já foi pedida no clique, e este play
    // pode chegar depois de a pessoa ter saído dela.
    if (video.autoplay) {
      video.autoplay = false;
      return;
    }
    if (retomada || video.webkitDisplayingFullscreen) return;
    // Play sem toque (fone, tecla de mídia): o navegador negaria a tela cheia.
    if (navigator.userActivation && !navigator.userActivation.isActive) return;
    expandirPlayer(modalVideoEl);
  }, true);
}

document.addEventListener('keydown', e => {
  if (playerCinema && e.key === 'Escape') {
    sairModoCinema();
    return;
  }
  if (modal.classList.contains('active')) {
    if (e.key === 'Escape' && !lightbox.classList.contains('active')) closeModal();
    else if (!lightbox.classList.contains('active')) trapFocus(modal, e);
  }
});

// ----------------------------------------
// Showreel lazy embed
// ----------------------------------------
const showreelEl = document.getElementById('showreelVideo');
if (showreelEl) {
  showreelEl.addEventListener('click', () => {
    const vid = showreelEl.dataset.videoId;
    if (vid && vid !== 'VIDEO_ID') {
      const lyt = document.createElement('lite-youtube');
      lyt.setAttribute('videoid', vid);
      // Mesma string dos players do modal: este aqui montava a sua própria e
      // ficou para trás nas duas últimas mudanças de parâmetro.
      lyt.setAttribute('params', PARAMS_YT);
      lyt.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';
      const container = showreelEl.parentNode;
      container.appendChild(lyt);
      showreelEl.remove();
      if (typeof lyt.activate === 'function') {
        // O iframe só nasce no activate(), e prepararPlayerYT precisa dele para
        // ter a quem falar.
        requestAnimationFrame(() => {
          lyt.activate();
          prepararPlayerYT(container);
        });
      }
      expandirPlayer(container);
    }
  });
}

// ----------------------------------------
// Scroll reveal
// ----------------------------------------
const revealElements = document.querySelectorAll('.sobre__image, .sobre__content, .trabalhos__header, .trabalhos__item, .showreel__container, .cta__content, .cta__quote, .contato__left, .contato__form, .quote__inner, .marcas__container');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  let trabalhoIdx = 0;
  revealElements.forEach(el => {
    el.classList.add('reveal');
    // Stagger reveal pra cards trabalhos — cascata visual (P2.5)
    if (el.classList.contains('trabalhos__item')) {
      el.style.setProperty('--i', trabalhoIdx % 6);
      trabalhoIdx++;
    }
    revealObserver.observe(el);
  });
} else {
  // Fallback: show all elements immediately
  revealElements.forEach(el => el.classList.add('reveal', 'visible'));
}

// ----------------------------------------
// Marcas -> Modal
// ----------------------------------------
// Custom cursor "PLAY" (P3.3) — só visível sobre cards de vídeo
(function setupCustomCursor() {
  if (window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursor);
  let raf;
  // Tracking só ativa quando o cursor está sobre um card (poupa rAF fora)
  document.querySelectorAll('.trabalhos__item').forEach(item => {
    item.addEventListener('mouseenter', () => cursor.classList.add('cursor--play'));
    item.addEventListener('mouseleave', () => cursor.classList.remove('cursor--play'));
    item.addEventListener('mousemove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      });
    });
  });
})();

// Magnetic hover em CTAs (P3.4) — translate sutil seguindo o cursor
(function setupMagneticCTAs() {
  if (window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = document.querySelectorAll('.btn, .header__cta');
  targets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      // Durante hover, transform reage rápido pra acompanhar mousemove sem lerp
      // Ordem CSS: background, color, border-color, box-shadow, transform
      el.style.transitionDuration = '0.3s, 0.3s, 0.3s, 0.3s, 0.08s';
    });
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.14}px, ${y * 0.14}px)`;
    });
    el.addEventListener('mouseleave', () => {
      // No mouseleave restaura transition mais lenta e zera transform → lerp suave
      el.style.transitionDuration = '';
      el.style.transform = '';
    });
  });
})();

// Clicar num produto da grade (Kit Kat, Nutren, Nescau) abre o modal da marca-mãe,
// que é longo — sem isto o visitante cai no topo sem entender por que o título mudou.
// O atraso espera a animação de abertura do modal; quem rola é o .modal.
function rolarAteSubmarca(nome) {
  if (!nome) return;
  setTimeout(() => {
    if (!modal.classList.contains('active')) return;
    const bloco = modal.querySelector(`.modal__submarca[data-submarca="${CSS.escape(nome)}"]`);
    if (!bloco) return;
    bloco.scrollIntoView({ behavior: 'smooth', block: 'center' });
    bloco.classList.add('modal__submarca--destaque');
    setTimeout(() => bloco.classList.remove('modal__submarca--destaque'), 2200);
  }, 420);
}

document.querySelectorAll('.marcas__item').forEach(item => {
  item.setAttribute('tabindex', '0');
  item.setAttribute('role', 'button');
  // Sem isto o nome acessível era só a marca ("Drogasil"), sem dizer o que o
  // clique faz. Na tela isso fica por conta do cursor e do role=button — o
  // rótulo "Ver projeto" no hover cobria a logo e foi removido.
  const marca = item.dataset.name;
  if (marca) item.setAttribute('aria-label', `Ver projeto de ${marca}`);

  const handleClientClick = () => {
    lastFocusedElement = document.activeElement;
    if (item.dataset.ids) {
      const ids = item.dataset.ids.split(',').map(Number);
      const projs = ids.map(id => projetos.find(p => p.id === id)).filter(Boolean);
      if (projs.length === 1) {
        openModalWithFocus(projs[0].id);
        rolarAteSubmarca(item.dataset.submarca);
        return;
      }
      showProjectPicker(projs);
      return;
    }
    const marcaName = item.dataset.name || item.textContent.trim();
    const projeto = projetos.find(p => p.nome.toLowerCase() === marcaName.toLowerCase());
    if (projeto) {
      openModalWithFocus(projeto.id);
    }
  };

  item.addEventListener('click', handleClientClick);
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClientClick(); }
  });
});

// Project picker for clients with multiple projects
function showProjectPicker(projs) {
  const existing = document.getElementById('projectPicker');
  if (existing) existing.remove();

  const picker = document.createElement('div');
  picker.id = 'projectPicker';
  picker.className = 'picker-overlay';
  picker.innerHTML = `
    <div class="picker-backdrop"></div>
    <div class="picker-content">
      <h3 class="picker-title">Escolha o projeto</h3>
      <div class="picker-options">
        ${projs.map(p => `
          <button class="picker-option" data-id="${p.id}">
            <span class="picker-option-name">${escapeHTML(p.nome)}</span>
            <span class="picker-option-label">${escapeHTML(p.categoriaLabel)}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;
  document.body.appendChild(picker);
  requestAnimationFrame(() => picker.classList.add('active'));

  const fecharPicker = () => {
    picker.classList.remove('active');
    document.removeEventListener('keydown', onPickerKeydown);
    setTimeout(() => picker.remove(), 300);
    if (lastFocusedElement) lastFocusedElement.focus();
  };
  function onPickerKeydown(e) {
    if (e.key === 'Escape') fecharPicker();
    else trapFocus(picker, e);
  }
  document.addEventListener('keydown', onPickerKeydown);

  picker.querySelector('.picker-backdrop').addEventListener('click', fecharPicker);
  const primeiraOpcao = picker.querySelector('.picker-option');
  if (primeiraOpcao) primeiraOpcao.focus();

  picker.querySelectorAll('.picker-option').forEach(btn => {
    btn.addEventListener('click', () => {
      picker.classList.remove('active');
      document.removeEventListener('keydown', onPickerKeydown);
      setTimeout(() => picker.remove(), 300);
      openModalWithFocus(parseInt(btn.dataset.id));
    });
  });
}

// ----------------------------------------
// Form
// ----------------------------------------
// O e-mail fica quebrado em data-user/data-dominio e só é remontado quando
// alguém clica. Montá-lo no carregamento deixaria o endereço no DOM, onde
// raspadores que executam JavaScript ainda o encontrariam; exigindo interação,
// ele não existe em lugar nenhum até uma pessoa de verdade pedir.
function montarEmail(el) {
  const user = el?.dataset.user;
  const dominio = el?.dataset.dominio;
  return (user && dominio) ? `${user}@${dominio}` : '';
}

// Seção Contato: botão "Mostrar e-mail" vira o endereço clicável.
document.querySelectorAll('.email-revelar').forEach(botao => {
  botao.addEventListener('click', () => {
    const endereco = montarEmail(botao);
    if (!endereco) return;
    const link = document.createElement('a');
    link.href = 'mailto:' + endereco;
    link.textContent = endereco;
    botao.replaceWith(link);
    // Mantém o teclado no lugar: quem acionou o botão continua no elemento
    // que tomou o seu lugar, em vez de perder o foco para o body.
    link.focus();
    if (typeof announceStatus === 'function') announceStatus('E-mail exibido: ' + endereco);
  });
});

// Rodapé: o ícone abre o cliente de e-mail no primeiro clique, sem etapa extra.
document.querySelectorAll('.email-abrir').forEach(link => {
  link.addEventListener('click', (e) => {
    const endereco = montarEmail(link);
    if (!endereco) return;
    e.preventDefault();
    window.location.href = 'mailto:' + endereco;
  });
});

// String aleatória do FormSubmit ("Invisible emails"): substitui o endereço de
// destino na URL, então o e-mail não existe em nenhum ponto do front-end — nem
// no HTML, nem aqui. Só o FormSubmit sabe para onde encaminhar.
// Para trocar de destino, gere uma nova string confirmando outro endereço lá.
const FORMSUBMIT_TOKEN = '6c5430f84d0c32ffe3e7e326393fcb61';

function endpointFormSubmit(viaAjax) {
  return 'https://formsubmit.co/' + (viaAjax ? 'ajax/' : '') + FORMSUBMIT_TOKEN;
}

const contatoForm = document.getElementById('contatoForm');
if (contatoForm) {
  // Preenche o action para preservar o submit nativo como fallback; o envio
  // normal continua sendo via fetch, logo abaixo.
  contatoForm.setAttribute('action', endpointFormSubmit(false));


  contatoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('button[type="submit"]');
    const status = document.getElementById('formStatus');
    const originalText = btn.textContent;
    // Espelha o texto do botão na região aria-live para leitores de tela.
    const anunciar = (msg) => { btn.textContent = msg; if (status) status.textContent = msg; };
    anunciar('Enviando...');
    btn.disabled = true;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(endpointFormSubmit(true), {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' },
        signal: controller.signal
      });
      clearTimeout(timeout);

      if (res.ok) {
        anunciar('Mensagem enviada!');
        form.reset();
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
        }, 3000);
      } else {
        throw new Error('Erro no envio');
      }
    } catch (err) {
      clearTimeout(timeout);
      if (err.name === 'AbortError') {
        anunciar('Tempo esgotado. Tente novamente.');
      } else if (!navigator.onLine) {
        anunciar('Sem conexão. Verifique sua internet.');
      } else {
        anunciar('Erro ao enviar. Tente novamente.');
      }
      btn.disabled = false;
      setTimeout(() => { btn.textContent = originalText; }, 3000);
    }
  });
}

// ----------------------------------------
// Lightbox Fullscreen (Photo Gallery)
// ----------------------------------------
const lightbox = document.getElementById('lightbox');
const lightboxTrack = document.getElementById('lightboxTrack');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let lbImages = [];
let lbIndex = 0;
let touchStartX = 0;
let touchEndX = 0;

// Clicar numa <img> (não focável) faz o Chromium limpar o foco para o body
// depois dos handlers — o que anularia o focus() do lightbox. Suprimir o
// comportamento padrão do mousedown preserva o foco que definimos no JS.
document.addEventListener('mousedown', e => {
  if (e.target.closest('.modal__galeria img, .modal__video-card')) e.preventDefault();
});

// Quem abriu o lightbox, para devolver o foco ao fechar (senão ele cai no body
// e o usuário de teclado volta ao topo da página).
let lbLastFocused = null;

function openLightbox(images, startIndex) {
  lbLastFocused = document.activeElement;
  lbImages = images;
  lbIndex = startIndex || 0;
  showLightboxImage();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
  if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove('active');
  // Only restore overflow if modal is not open
  if (!modal.classList.contains('active')) {
    document.body.style.overflow = '';
  }
  lightboxTrack.innerHTML = '';
  if (lbLastFocused && document.contains(lbLastFocused)) lbLastFocused.focus();
  lbLastFocused = null;
}

// Fotos da galeria são <img> puras: sem isto o lightbox só abre por mouse.
function tornarFotoAcessivel(img, lista, indice, nomeProjeto) {
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
  img.setAttribute('aria-label', `Ampliar foto ${indice + 1} de ${lista.length}, ${nomeProjeto}`);
  img.addEventListener('click', () => openLightbox(lista, indice));
  img.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(lista, indice); }
  });
}

function showLightboxImage() {
  const img = document.createElement('img');
  img.src = lbImages[lbIndex];
  img.alt = `Foto ${lbIndex + 1}`;
  img.onerror = function() { this.alt = 'Imagem indisponível'; this.style.opacity = '0.3'; };
  lightboxTrack.innerHTML = '';
  lightboxTrack.appendChild(img);
  lightboxCounter.textContent = `${lbIndex + 1} / ${lbImages.length}`;
  lightboxPrev.style.display = lbImages.length > 1 ? '' : 'none';
  lightboxNext.style.display = lbImages.length > 1 ? '' : 'none';
}

function lightboxGoTo(dir) {
  lbIndex = (lbIndex + dir + lbImages.length) % lbImages.length;
  showLightboxImage();
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.querySelector('.lightbox__backdrop').addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => lightboxGoTo(-1));
lightboxNext.addEventListener('click', () => lightboxGoTo(1));

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightboxGoTo(-1);
  if (e.key === 'ArrowRight') lightboxGoTo(1);
  trapFocus(lightbox, e);
});

// Touch swipe support
lightboxTrack.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightboxTrack.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 50) {
    lightboxGoTo(diff > 0 ? 1 : -1);
  }
}, { passive: true });

// ----------------------------------------
// "Carregar Mais" — limita projetos visíveis
// ----------------------------------------
(function() {
  const grid = document.getElementById('trabalhosGrid');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const loadMoreWrap = loadMoreBtn ? loadMoreBtn.parentElement : null;
  if (!grid || !loadMoreBtn) return;

  const allItems = Array.from(grid.querySelectorAll('.trabalhos__item'));

  // Um clique só despejava os 44 projetos de uma vez. Agora o botão revela um
  // lote por vez e diz quantos ainda faltam.
  let limite = PROJETOS_POR_PAGINA;

  const doFiltroAtual = () => allItems.filter(i => !i.classList.contains('hidden'));

  function applyLimit() {
    const visiveis = doFiltroAtual();
    visiveis.forEach((item, i) => { item.style.display = i < limite ? '' : 'none'; });
    allItems.forEach(item => {
      if (item.classList.contains('hidden')) item.style.display = 'none';
    });

    const restantes = visiveis.length - limite;
    if (loadMoreWrap) loadMoreWrap.classList.toggle('hidden', restantes <= 0);
    if (restantes > 0) {
      const lote = Math.min(restantes, PROJETOS_POR_PAGINA);
      loadMoreBtn.textContent = `Carregar mais ${lote} (${restantes} restantes)`;
    }
  }

  applyLimit();

  loadMoreBtn.addEventListener('click', () => {
    const antes = limite;
    limite += PROJETOS_POR_PAGINA;
    applyLimit();

    const visiveis = doFiltroAtual();
    // Sem isto o foco cai no body quando o botão some no último lote — e mesmo
    // quando ele fica, o teclado perde o lugar na grade.
    const primeiroNovo = visiveis[antes];
    if (primeiroNovo) {
      primeiroNovo.setAttribute('tabindex', primeiroNovo.getAttribute('tabindex') || '0');
      primeiroNovo.focus({ preventScroll: true });
    }
    if (typeof announceStatus === 'function') {
      const exibidos = Math.min(limite, visiveis.length);
      announceStatus(exibidos >= visiveis.length
        ? `Todos os ${visiveis.length} projetos foram carregados.`
        : `Exibindo ${exibidos} de ${visiveis.length} projetos.`);
    }
  });

  // Re-apply on filter change
  filtros.forEach(btn => {
    btn.addEventListener('click', () => {
      limite = PROJETOS_POR_PAGINA;
      setTimeout(applyLimit, 10);
    });
  });
})();

// ----------------------------------------
// CTA de contato dentro do modal
// ----------------------------------------
(function() {
  const modalBody = document.querySelector('.modal__body');
  if (!modalBody) return;

  const existingCTA = modalBody.querySelector('.modal__contact-cta');
  if (existingCTA) return;

  const cta = document.createElement('a');
  cta.href = '#contato';
  cta.className = 'btn modal__contact-cta';
  cta.textContent = 'Solicitar Orçamento';
  cta.style.cssText = 'display:inline-block;margin-top:32px;';
  cta.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal();
    setTimeout(() => {
      document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
    }, 400);
  });
  modalBody.appendChild(cta);
})();

// ----------------------------------------
// Hover video cleanup — remove após 5s de mouseleave
// ----------------------------------------
(function() {
  const MAX_CACHED = 3;
  const cachedVideos = [];

  document.querySelectorAll('.trabalhos__item').forEach(item => {
    item.addEventListener('mouseleave', () => {
      const video = item.querySelector('.trabalhos__hover-video');
      if (!video) return;
      cachedVideos.push({ el: video, item: item });
      while (cachedVideos.length > MAX_CACHED) {
        const oldest = cachedVideos.shift();
        if (oldest.el && oldest.el.parentNode) {
          if (oldest.el.tagName === 'VIDEO') {
            oldest.el.pause();
            oldest.el.removeAttribute('src');
            oldest.el.load();
          } else if (oldest.el.tagName === 'IFRAME') {
            // Para parar o player YouTube e liberar recursos
            oldest.el.src = 'about:blank';
          }
          oldest.el.remove();
        }
      }
    });
  });
})();

// ----------------------------------------
// Filtro por URL — ?filtro=fotografia#trabalhos
// ----------------------------------------
// A página de serviços linka para categorias específicas do portfólio. Em vez de
// duplicar a lógica de filtro, dispara um clique real no botão correspondente:
// assim tanto o filtro quanto a paginação reagem exatamente como no clique do
// usuário. Fica no fim do arquivo de propósito — os dois listeners (filtro e
// "Carregar Mais") já estão registrados a esta altura.
(function() {
  const filtroURL = new URLSearchParams(window.location.search).get('filtro');
  if (!filtroURL) return;

  const btn = document.querySelector(`.trabalhos__filtro[data-filter="${CSS.escape(filtroURL)}"]`);
  if (!btn || btn.classList.contains('active')) return;

  btn.click();

  // O href da página de serviços já traz #trabalhos, mas o navegador rola até a
  // âncora antes do filtro rodar — e a grade encurta debaixo do usuário. Rolar
  // de novo aqui recoloca a seção no lugar certo.
  const secao = document.getElementById('trabalhos');
  if (secao && window.location.hash === '#trabalhos') {
    secao.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
})();
