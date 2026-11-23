export type PortfolioItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  status: "published" | "placeholder";
  href?: string;
  icon: "systems" | "sites" | "content";
};

/** Placeholders prontos para receber cases reais na Fase 2 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: "case-gestao",
    title: "Sistema de gestão operacional",
    category: "Sistemas",
    description:
      "Plataforma sob medida para centralizar processos, indicadores e rotinas de uma operação em expansão.",
    status: "placeholder",
    icon: "systems",
  },
  {
    id: "case-institucional",
    title: "Site institucional de alto impacto",
    category: "Sites",
    description:
      "Presença digital com narrativa de marca, performance e conversão — do hero ao formulário.",
    status: "placeholder",
    icon: "sites",
  },
  {
    id: "case-conteudo",
    title: "Ecossistema de conteúdo e vídeo",
    category: "Conteúdos",
    description:
      "Estratégia editorial, produção audiovisual e distribuição para posicionar a marca no digital.",
    status: "placeholder",
    icon: "content",
  },
];

export const portfolioSection = {
  id: "portfolio",
  eyebrow: "Portfólio",
  title: "Cases que contam o que a gente entrega",
  lead: "Estamos documentando nossos projetos. Em breve, cases completos com contexto, solução e resultado.",
} as const;
