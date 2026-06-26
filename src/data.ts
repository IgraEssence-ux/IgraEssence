import { ServiceItem, PackageItem, DifferentialItem } from './types';

export const SLOGAN = "Da ideia ao sucesso: transformamos talento em marca, música em negócio e sonhos em carreira.";
export const TAGLINE = "Transformamos talentos em marcas de sucesso através de áudio profissional, direção artística e marketing estratégico.";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 1,
    title: "Produção Musical",
    category: "audio",
    description: "Criamos músicas com qualidade profissional que se destacam nas plataformas digitais e tocam a alma do público.",
    iconName: "Music",
    services: [
      "Composição personalizada",
      "Criação de instrumentais e Beats exclusivos",
      "Gravação de voz profissional",
      "Direção vocal especializada",
      "Edição detalhada de áudio",
      "Mixagem de alta definição",
      "Masterização padrão internacional",
      "Produção de Jingles marcantes",
      "Spots publicitários de impacto",
      "Produção completa de EPs e Álbuns"
    ]
  },
  {
    id: 2,
    title: "Gestão de Carreira Artística",
    category: "business",
    description: "Estruturamos e planejamos cada passo da sua jornada artística para consolidar seu espaço no mercado profissional.",
    iconName: "TrendingUp",
    services: [
      "Planejamento estratégico de carreira",
      "Definição de posicionamento e identidade artística",
      "Posicionamento no mercado fonográfico",
      "Organização e otimização de agenda",
      "Gestão de imagem e presença pública",
      "Desenvolvimento sólido de marca pessoal",
      "Planejamento financeiro de carreira",
      "Consultoria artística personalizada"
    ]
  },
  {
    id: 3,
    title: "Direção Artística",
    category: "creative",
    description: "Transformamos ideias e conceitos em projetos audiovisuais de alto impacto que emocionam e geram conexão.",
    iconName: "Compass",
    services: [
      "Direção de videoclipes conceituais",
      "Direção de sessões fotográficas marcantes",
      "Direção de palco e presença cênica",
      "Desenvolvimento de conceitos artísticos originais",
      "Construção de identidade visual holística",
      "Acompanhamento em gravações de estúdio",
      "Desenvolvimento de projetos musicais integrados"
    ]
  },
  {
    id: 4,
    title: "Marketing Musical",
    category: "media",
    description: "Fazemos sua voz e sua arte ecoarem mais longe, alcançando novos públicos e impulsionando seu engajamento.",
    iconName: "Megaphone",
    services: [
      "Estratégia completa de lançamentos",
      "Campanhas de divulgação multicanal",
      "Marketing digital especializado",
      "Tráfego pago (Facebook Ads, Google Ads, YouTube)",
      "Estratégias de crescimento nas redes sociais",
      "Planejamento estratégico de conteúdo",
      "Branding artístico direcionado",
      "Promoção focada de singles e álbuns"
    ]
  },
  {
    id: 5,
    title: "Distribuição Digital",
    category: "media",
    description: "Colocamos suas músicas nas vitrines do mundo todo, garantindo monetização e proteção dos seus direitos.",
    iconName: "Globe",
    services: [
      "Distribuição para Spotify, Apple Music, YouTube Music",
      "Distribuição para TikTok, Instagram, Facebook",
      "Lançamento em Deezer, Amazon Music, Boomplay, Audiomack",
      "Gestão transparente de royalties e direitos de execução",
      "Estratégias robustas de monetização",
      "Geração e cadastro oficial de códigos ISRC",
      "Organização e agendamento dos lançamentos nas lojas"
    ]
  },
  {
    id: 6,
    title: "Gestão de Mídia",
    category: "media",
    description: "Fortalecemos sua presença e cuidamos de todos os canais digitais onde seu público interage com sua marca.",
    iconName: "Share2",
    services: [
      "Gestão profissional de perfil do Instagram",
      "Gestão de página oficial do Facebook",
      "Gestão estratégica de TikTok",
      "Otimização e gestão de canal no YouTube",
      "Configuração e gestão de Spotify for Artists",
      "Cronograma e planejamento de publicações",
      "Criação e execução de campanhas digitais",
      "Relatórios mensais detalhados de desempenho"
    ]
  },
  {
    id: 7,
    title: "Design Gráfico",
    category: "visual",
    description: "Criamos a estética visual de cada lançamento e elemento de comunicação com apelo moderno e profissional.",
    iconName: "Palette",
    services: [
      "Desenvolvimento de logotipos exclusivos",
      "Criação de capas oficiais para singles",
      "Design de capas artísticas para álbuns",
      "Flyers digitais e materiais de divulgação",
      "Cartazes promocionais de shows e eventos",
      "Banners para plataformas e redes sociais",
      "Identidade visual corporativa e artística",
      "Cartões de visita físicos e interativos",
      "Kits visuais completos para redes sociais",
      "Material publicitário impresso ou digital"
    ]
  },
  {
    id: 8,
    title: "Produção Audiovisual",
    category: "visual",
    description: "Contamos suas histórias em formato de vídeo de altíssima qualidade cinematográfica para cativar as telas.",
    iconName: "Video",
    services: [
      "Produção de videoclipes de alto nível",
      "Lyrics Video criativos e modernos",
      "Criação de Visualizers envolventes",
      "Teasers dinâmicos para campanhas",
      "Vídeos de alta retenção para Reels e Shorts",
      "Gravação e direção de Making Of",
      "Vídeos promocionais para turnês",
      "Entrevistas exclusivas e documentários"
    ]
  },
  {
    id: 9,
    title: "Fotografia Profissional",
    category: "visual",
    description: "Capturamos sua melhor essência em ensaios com iluminação e pós-produção profissional de estúdio.",
    iconName: "Camera",
    services: [
      "Ensaios fotográficos em estúdio e locações",
      "Fotos promocionais de alta definição",
      "Cobertura fotográfica de eventos e shows",
      "Fotos exclusivas para capas de lançamentos",
      "Fotografia institucional para portfólios e imprensa"
    ]
  },
  {
    id: 10,
    title: "Branding Artístico",
    category: "business",
    description: "Muito além de música: moldamos artistas para se tornarem marcas registradas fortes e memoráveis.",
    iconName: "Sparkles",
    services: [
      "Definição e validação de nome artístico",
      "Posicionamento conceitual de marca",
      "Unificação de identidade visual global",
      "Definição de linguagem e tom de comunicação",
      "Estudo detalhado de público-alvo e nicho",
      "Estratégia personalizada de crescimento comercial"
    ]
  },
  {
    id: 11,
    title: "Assessoria de Imprensa",
    category: "business",
    description: "Conectamos sua história com jornalistas, canais de rádio, TV e portais para ampliar sua relevância.",
    iconName: "FileText",
    services: [
      "Divulgação estratégica em mídias especializadas",
      "Agendamento de entrevistas exclusivas",
      "Inserção em portais influentes e blogs de música",
      "Envio de releases para programas de rádio",
      "Assessoria para aparições em TV local e nacional",
      "Divulgação e contatos com Podcasts relevantes"
    ]
  },
  {
    id: 12,
    title: "Gestão Comercial",
    category: "business",
    description: "Fechamos negócios inteligentes para transformar sua paixão artística em receitas sustentáveis.",
    iconName: "DollarSign",
    services: [
      "Captação ativa de shows e apresentações",
      "Negociação profissional de contratos comerciais",
      "Parcerias e collabs com marcas de renome",
      "Prospecção de patrocínios para turnês",
      "Gestão burocrática de cachês e pagamentos",
      "Licenciamento musical e sincronização audiovisual"
    ]
  },
  {
    id: 13,
    title: "Consultoria",
    category: "business",
    description: "Oferecemos mentorias personalizadas de curto ou longo prazo para resolver gargalos imediatos na sua carreira.",
    iconName: "HelpCircle",
    services: [
      "Diagnóstico completo e detalhado de carreira",
      "Criação de plano estruturado de crescimento",
      "Correção de imagem e posicionamento digital",
      "Estratégias avançadas de monetização artística",
      "Mentoria para desenvolvimento profissional"
    ]
  }
];

export const PACKAGES_DATA: PackageItem[] = [
  {
    id: "basic",
    title: "Pacote Básico",
    tag: "Ideal para começar com pé direito",
    description: "A base profissional que todo artista precisa para gravar, lançar e disponibilizar sua música oficialmente no mercado.",
    services: [
      "Produção Musical Profissional",
      "Distribuição Digital nas Principais Plataformas",
      "Criação da Capa Oficial do Lançamento"
    ],
    highlighted: false
  },
  {
    id: "pro",
    title: "Pacote Profissional",
    tag: "O padrão da indústria musical",
    description: "Uma solução robusta de lançamento com produção musical, videoclipe de alto impacto, marketing focado e gestão completa de redes.",
    services: [
      "Produção Musical Avançada",
      "Produção de Videoclipe / Lyrics Video",
      "Estratégia Completa de Marketing & Lançamento",
      "Gestão Estratégica das Redes Sociais",
      "Distribuição Digital com Divulgação de Playlist"
    ],
    highlighted: true
  },
  {
    id: "premium",
    title: "Pacote Premium",
    tag: "Gestão e aceleração de elite",
    description: "Sua carreira gerida por especialistas de ponta. Inclui todas as frentes de produção artística, assessoria, design e comercial.",
    services: [
      "Gestão Completa de Carreira de 360°",
      "Produção Musical e Direção Artística",
      "Produção Audiovisual e Fotografia Completa",
      "Marketing Musical e Gestão Avançada de Mídia",
      "Identidade Visual & Design Gráfico Premium",
      "Distribuição Digital, ISRC e Direitos de Royalties",
      "Assessoria de Imprensa, Entrevistas e Rádio",
      "Gestão Comercial Completa (Venda de Shows e Contratos)"
    ],
    highlighted: false
  }
];

export const DIFFERENTIALS_DATA: DifferentialItem[] = [
  {
    id: 1,
    title: "Atendimento Personalizado",
    description: "Entendemos que cada artista é único. Não usamos fórmulas prontas; desenhamos estratégias de acordo com a sua essência.",
    iconName: "User"
  },
  {
    id: 2,
    title: "Equipe Multidisciplinar",
    description: "Especialistas qualificados em engenharia de som, direção cênica, marketing digital, design gráfico e direito comercial artístico.",
    iconName: "Users"
  },
  {
    id: 3,
    title: "Planejamento Estratégico",
    description: "Tudo é feito com dados, cronogramas e metas bem definidos. Minimizamos erros para garantir o máximo retorno comercial.",
    iconName: "Target"
  },
  {
    id: 4,
    title: "Produção de Alta Qualidade",
    description: "Acesso a equipamentos e mentes brilhantes que dominam as ferramentas necessárias para competir em nível mundial.",
    iconName: "Cpu"
  },
  {
    id: 5,
    title: "Acompanhamento Contínuo",
    description: "Não entregamos um produto e vamos embora. Estaremos ao seu lado em cada etapa do show, do estúdio e da negociação.",
    iconName: "Award"
  },
  {
    id: 6,
    title: "Soluções Completas",
    description: "Esqueça a dor de cabeça de negociar com dezenas de fornecedores. Oferecemos áudio, vídeo, design e negócios sob o mesmo teto.",
    iconName: "Shield"
  }
];
