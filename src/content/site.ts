export const instagram = "https://www.instagram.com/gtprojeto/";
export const siteUrl = process.env.SITE_URL;
export const contact = { email: "", phone: "" };
export const signature =
  "Desde 2014, conectando fé, conhecimento e oportunidades.";
export const navigation = [
  ["Início", "/"],
  ["Sobre nós", "/sobre"],
  ["Serviços", "/servicos"],
  ["Projetos", "/projetos"],
  ["Histórias reais", "/historias"],
  ["Conteúdos", "/conteudos"],
  ["Contato", "/contato"],
] as const;

export const services = [
  {
    slug: "turismo",
    title: "Turismo e passagens",
    type: "Serviço comercial",
    text: "Apoio no planejamento de viagens e na emissão ou intermediação de passagens, conforme disponibilidade. Consulte o GT para conhecer as opções para seu itinerário.",
  },
  {
    slug: "orientacao",
    title: "Orientação migratória",
    type: "Serviço comercial",
    text: "Informação e acompanhamento profissional de acordo com os procedimentos atendidos pelo GT. A decisão sobre cada pedido cabe às autoridades competentes.",
  },
  {
    slug: "mobilidade",
    title: "Mobilidade internacional",
    type: "Informação gratuita",
    text: "Recursos introdutórios sobre planejamento de mudança, pesquisa de oportunidades e preparação profissional. Quando houver indicação de parceiros, a contratação é tratada com o prestador indicado.",
  },
];

type Project = {
  slug: string;
  title: string;
  type: string;
  text: string;
  audience: string;
  method: string;
  history: string;
  image: string;
  alt: string;
};
export const projects: Project[] = [
  {
    slug: "gt-aguias-de-cristo",
    title: "GT Águias de Cristo",
    type: "Institucional",
    text: "Conhecimento, compromisso social e fé para apoiar novos começos.",
    audience:
      "Pessoas em busca de orientação para planejar uma viagem ou uma mudança internacional.",
    method:
      "O GT reúne orientação, experiência no turismo e iniciativas educativas. Cada atividade informa seu escopo e suas condições.",
    history:
      "A identidade Águias de Cristo foi adotada após a mudança de Maria para Portugal.",
    image: "/images/lisboa.jpg",
    alt: "Vista urbana de Lisboa",
  },
  {
    slug: "rota-espanha",
    title: "Projeto Rota Espanha",
    type: "Iniciativa voluntária",
    text: "Informação aberta para quem quer conhecer o mercado de trabalho e planejar uma mudança para a Espanha.",
    audience:
      "Quem está pesquisando cidades, regiões e possibilidades de trabalho na Espanha.",
    method:
      "Compartilha oportunidades públicas, orientações gerais e recursos para preparar currículos e pesquisar empregadores. O acesso às informações divulgadas nas redes é gratuito. As candidaturas são feitas diretamente com as empresas, que conduzem suas seleções.",
    history:
      "A iniciativa nasceu da expansão do trabalho educativo do GT na Europa.",
    image: "/images/espanha.jpg",
    alt: "Edifícios em uma cidade espanhola",
  },
  {
    slug: "metodo-g3",
    title: "Método G3",
    type: "Preparação profissional",
    text: "Uma metodologia de preparação para entrevistas e oportunidades profissionais.",
    audience:
      "Pessoas que desejam se preparar para entrevistas e processos seletivos.",
    method:
      "A metodologia é estruturada em três etapas e aborda comunicação, apresentação pessoal, postura e desempenho em entrevistas.",
    history:
      "Maria desenvolveu o método durante o trabalho de inclusão profissional com o GT Relações e Profissões.",
    image: "/images/caderno.jpg",
    alt: "Caderno aberto sobre uma mesa",
  },
];

export const timeline = [
  {
    title: "2014 — O início",
    text: "O projeto nasceu em São Paulo com foco na inclusão profissional de pessoas migrantes.",
  },
  {
    title: "Acolhimento e profissão",
    text: "No Centro de Acolhida vinculado ao SEFRAS, Maria acolheu, orientou e encaminhou pessoas migrantes e refugiadas para oportunidades de trabalho. Desse trabalho surgiu o GT Relações e Profissões.",
  },
  {
    title: "Método G3",
    text: "A experiência na preparação de candidatos levou Maria a estruturar uma metodologia em três etapas para entrevistas e processos seletivos.",
  },
  {
    title: "Novos horizontes",
    text: "A mudança para Portugal ampliou a atuação do GT em passagens aéreas, turismo e orientação migratória.",
  },
  {
    title: "Uma nova rota",
    text: "O trabalho educativo cresceu com iniciativas abertas à comunidade, entre elas o Projeto Rota Espanha.",
  },
];

type Article = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  alt: string;
  sections: Array<{ title: string; text: string }>;
};
export const articles: Article[] = [
  {
    slug: "trabalho-na-espanha",
    title: "Como pesquisar oportunidades de trabalho na Espanha",
    category: "Espanha",
    summary: "Organize sua pesquisa e aprenda a avaliar as vagas que encontra.",
    image: "/images/espanha.jpg",
    alt: "Paisagem urbana na Espanha",
    sections: [
      {
        title: "Defina o que você procura",
        text: "Liste funções que combinam com sua experiência, cidades de interesse e idiomas exigidos. Use esses critérios para organizar a busca.",
      },
      {
        title: "Confira a origem da vaga",
        text: "Procure a publicação no site do empregador e verifique os canais oficiais de candidatura. Registre prazos e requisitos e consulte as autoridades competentes para confirmar as condições aplicáveis ao seu caso.",
      },
    ],
  },
  {
    slug: "mudar-de-pais",
    title: "O que considerar antes de mudar de país",
    category: "Planejamento migratório",
    summary: "Comece pelo orçamento, pela moradia e por uma rede de apoio.",
    image: "/images/lisboa.jpg",
    alt: "Edifícios e telhados de Lisboa",
    sections: [
      {
        title: "Planeje os primeiros meses",
        text: "Monte um orçamento que inclua moradia temporária, transporte, alimentação e imprevistos. Pesquise custos em mais de uma região.",
      },
      {
        title: "Organize sua documentação",
        text: "Faça uma lista dos documentos pessoais e profissionais relevantes. Confira a validade e confirme os requisitos com os órgãos oficiais do destino.",
      },
    ],
  },
  {
    slug: "curriculo-preparado",
    title: "Como preparar um currículo para a vaga",
    category: "Preparação profissional",
    summary: "Apresente sua experiência com clareza e exemplos concretos.",
    image: "/images/caderno.jpg",
    alt: "Material de escrita sobre uma mesa",
    sections: [
      {
        title: "Leia a descrição da vaga",
        text: "Identifique as competências pedidas e destaque experiências que demonstram como você as aplicou.",
      },
      {
        title: "Revise antes de enviar",
        text: "Confira datas, contatos e legibilidade. Guarde uma versão de cada candidatura para retomar os exemplos antes de uma entrevista.",
      },
    ],
  },
  {
    slug: "planejar-viagem-internacional",
    title: "Planejamento de uma viagem internacional",
    category: "Turismo e viagens",
    summary: "Organize documentos, reservas e prioridades antes do embarque.",
    image: "/images/hero.webp",
    alt: "Janela de avião iluminada pelo sol",
    sections: [
      {
        title: "Monte um roteiro possível",
        text: "Considere o tempo entre conexões e deslocamentos e reserve margem para mudanças. Revise as condições das reservas antes de pagar.",
      },
      {
        title: "Confira os detalhes de embarque",
        text: "Consulte a companhia aérea sobre bagagem e acompanhe o itinerário. Verifique em fontes oficiais os requisitos de entrada e conexão aplicáveis à sua viagem.",
      },
    ],
  },
  {
    slug: "pesquisar-cidades-portugal",
    title: "Como pesquisar cidades em Portugal",
    category: "Portugal",
    summary: "Compare bairros, transporte e custos com base em sua rotina.",
    image: "/images/lisboa.jpg",
    alt: "Vista da paisagem urbana portuguesa",
    sections: [
      {
        title: "Compare a rotina de cada lugar",
        text: "Considere transporte, acesso a serviços, tempo de deslocamento e custo de moradia. Consulte mapas, operadores locais e páginas municipais.",
      },
    ],
  },
];

export const stories: Array<{
  name: string;
  location?: string;
  text: string;
  photo?: string;
  type: string;
}> = [];
export const founderPortrait: { src: string; alt: string } | null = null;

export const imageCredits = [
  { label: "Cabine de avião · imagem editorial gerada" },
  {
    label: "Lisboa · Unsplash",
    href: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b",
  },
  {
    label: "Espanha · Unsplash",
    href: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4",
  },
  {
    label: "Caderno · Unsplash",
    href: "https://images.unsplash.com/photo-1455390582262-044cdead277a",
  },
];
export const officialLogo: {
  src: string;
  width: number;
  height: number;
} | null = null;
export const heroImage = {
  src: "/images/hero.webp",
  alt: "",
  illustrative: true,
};
