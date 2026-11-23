export type Brand = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  /** Cor de fundo alinhada ao asset oficial do logo */
  panel: string;
  /** Escala visual do logo no grid */
  logoSize?: "md" | "lg" | "xl" | "2xl";
  href?: string;
};

/** Marcas e produtos do ecossistema Cerratins */
export const brands: Brand[] = [
  {
    id: "mandatox",
    name: "MandatoX",
    tagline: "Sistema de Gestão Política",
    description:
      "Plataforma para organizar gabinete, demandas e rotinas de mandato com clareza e ritmo.",
    logo: "/brands/mandatox.jpeg",
    panel: "#ffffff",
    href: "https://mandatox.web.app/",
  },
  {
    id: "eixo-tv",
    name: "eixo",
    tagline: "TV Digital do Tocantins",
    description:
      "Canal digital com olhar local — conteúdo, presença e distribuição para o Tocantins.",
    logo: "/brands/eixo-tv.jpeg",
    panel: "#000b38",
    href: "https://www.eixotocantins.com.br",
  },
  {
    id: "appt",
    name: "APPT",
    tagline: "Associação de Páginas e Portais de Notícias do TO",
    description:
      "Rede que articula portais e páginas de notícia do estado em torno de informação e colaboração.",
    logo: "/brands/appt.png",
    panel: "#ffffff",
    href: "https://appt-to.web.app/",
  },
  {
    id: "miracaxi",
    name: "Miracaxi",
    tagline: "@miracaxioficial",
    description:
      "Marca cultural com energia de festa, identidade forte e presença viva no digital.",
    logo: "/brands/miracaxi.png",
    panel: "#4b1d8f",
    logoSize: "lg",
    href: "https://instagram.com/miracaxioficial",
  },
  {
    id: "debugando-ideias",
    name: "Debugando Ideias",
    tagline: "Podcast",
    description:
      "Conversas sobre tecnologia, criação e negócios — ideias em aberto, sem enrolação.",
    logo: "/brands/debugando-ideias.jpeg",
    panel: "#0c0b2a",
    logoSize: "xl",
    href: "https://www.youtube.com/@podcastdebugandoideias",
  },
  {
    id: "mao-no-trampo",
    name: "Mão No Trampo",
    tagline: "Do papo à entrega",
    description:
      "Marca prática para quem quer colocar a mão na massa — serviços, rotina e resultado.",
    logo: "/brands/mao-no-trampo.jpeg",
    panel: "#ffffff",
    logoSize: "2xl",
  },
];

export const brandsSection = {
  id: "marcas",
  eyebrow: "07 · Ecossistema",
  title: "Marcas que nascem na Cerratins",
  lead: "Produtos, mídia e cultura sob a mesma engenharia — prova além do projeto pontual.",
} as const;
