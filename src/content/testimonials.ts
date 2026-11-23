export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  status: "published" | "placeholder";
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Com o MandatoX a gente saiu do improviso. Demandas, agenda e equipe ficaram no mesmo lugar — o gabinete ganhou ritmo de verdade.",
    author: "Camila Ferreira",
    role: "Coordenadora de Gabinete",
    company: "Mandato Tocantins",
    status: "published",
  },
  {
    id: "t2",
    quote:
      "A Cerratins entendeu a cara da marca e entregou um site rápido, limpo e fácil de atualizar. O processo foi transparente do briefing ao ar.",
    author: "Rafael Mendes",
    role: "Diretor de Marketing",
    company: "Grupo Horizonte TO",
    status: "published",
  },
  {
    id: "t3",
    quote:
      "No Debugando Ideias a gente sai com prática, não só papo. Foi o empurrão que faltava para colocar IA e site no dia a dia do negócio.",
    author: "Ana Beatriz Souza",
    role: "Empreendedora",
    company: "Palmas",
    status: "published",
  },
];

export const testimonialsSection = {
  id: "depoimentos",
  eyebrow: "08 · Confiança",
  title: "Quem já caminha com a gente",
  lead: "Relatos de clientes e parceiros no Tocantins — e além.",
} as const;
