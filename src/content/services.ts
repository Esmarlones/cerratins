export type Service = {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  highlights: string[];
  outcomes: string[];
  body: string;
  href: string;
  icon: "systems" | "automation" | "ai" | "sites" | "content" | "courses";
};

export const servicesSection = {
  eyebrow: "02 · Serviços",
  title: "O que entregamos",
  lead: "Seis frentes de engenharia e produto — do software à capacitação — com a mesma assinatura Cerratins.",
} as const;

export const servicesPage = {
  eyebrow: "Capacidades",
  title: "O que a Cerratins entrega de ponta a ponta",
  lead: "Seis frentes de engenharia e produto — para operar, automatizar, comunicar e capacitar com a mesma marca.",
} as const;

export const services: Service[] = [
  {
    id: "sistemas",
    slug: "sistemas",
    title: "Sistemas e software sob medida",
    shortTitle: "Sistemas",
    description:
      "Plataformas web e mobile para gestão, operação e escala — com arquitetura pensada para crescer, integrar e evoluir sem recomeçar do zero.",
    highlights: [
      "ERPs leves e portais internos",
      "Apps web e mobile",
      "Painéis, APIs e módulos sob demanda",
    ],
    outcomes: [
      "Painel e rotinas sob controle",
      "Base pronta para integrar e escalar",
      "Time operando sem gambiarra",
    ],
    body: "Projetamos o núcleo do produto com APIs claras, papéis de acesso e módulos que dão para evoluir. Do ERP leve ao portal interno: o software nasce para a operação — não para a apresentação.",
    href: "/servicos#sistemas",
    icon: "systems",
  },
  {
    id: "automacao",
    slug: "automacao",
    title: "Automação e integrações",
    shortTitle: "Automação",
    description:
      "Conectamos ferramentas, eliminamos retrabalho e orquestramos fluxos: do WhatsApp ao ERP, do formulário ao CRM — processo rodando sem depender de planilha.",
    highlights: [
      "RPA e fluxos operacionais",
      "Integrações entre sistemas e APIs",
      "Bots, filas e notificações inteligentes",
    ],
    outcomes: [
      "Menos cópia manual entre ferramentas",
      "SLA e status visíveis",
      "Fluxo que roda sem depender de alguém lembrar",
    ],
    body: "Orquestramos eventos, filas e integrações. WhatsApp, planilha, CRM e ERP deixam de ser ilhas. Cada etapa tem dono, log e próximo passo automático.",
    href: "/servicos#automacao",
    icon: "automation",
  },
  {
    id: "ia",
    slug: "inteligencia-artificial",
    title: "Inteligência artificial aplicada",
    shortTitle: "IA",
    description:
      "IA no negócio de verdade: assistentes, análise de documentos, atendimento, geração de conteúdo e copilots internos — com segurança e mensuração de resultado.",
    highlights: [
      "Assistentes e chatbots sob medida",
      "Automação com LLMs e agentes",
      "Análise de dados e documentos",
    ],
    outcomes: [
      "Atendimento e triagem com critério",
      "Documentos viram ação",
      "Copilot interno com métrica",
    ],
    body: "Colocamos modelos onde há volume e repetição: leitura, classificação, rascunho e disparo de fluxo. Sempre com humano no ponto certo e rastreabilidade da decisão.",
    href: "/servicos#ia",
    icon: "ai",
  },
  {
    id: "sites",
    slug: "sites",
    title: "Sites e produtos digitais",
    shortTitle: "Sites",
    description:
      "Presença digital com performance, SEO e conversão: institucionais, landings, e-commerce e experiências que carregam a cara da marca — e carregam rápido.",
    highlights: [
      "Institucionais e landing pages",
      "E-commerce e catálogos",
      "Performance, SEO e acessibilidade",
    ],
    outcomes: [
      "Presença rápida e memorável",
      "SEO e conversão no mesmo produto",
      "Marca com cara de tecnologia",
    ],
    body: "Construímos experiências institucionais e comerciais com performance de produto. Hero, narrativa, prova e conversão — medidos, não só bonitos.",
    href: "/servicos#sites",
    icon: "sites",
  },
  {
    id: "conteudos",
    slug: "conteudos-digitais",
    title: "Conteúdos e posicionamento digital",
    shortTitle: "Conteúdos",
    description:
      "Narrativa, vídeo e distribuição para marcas de tecnologia e negócios regionais que precisam aparecer com clareza — do roteiro à publicação.",
    highlights: [
      "Estratégia editorial e copy",
      "Produção audiovisual",
      "Marketing digital orientado a resultado",
    ],
    outcomes: [
      "Narrativa consistente",
      "Conteúdo que posiciona autoridade",
      "Distribuição com ritmo",
    ],
    body: "Unimos roteiro, vídeo e distribuição para marcas que precisam soar modernas sem perder raiz. Conteúdo alinhado ao que o software e a operação realmente entregam.",
    href: "/servicos#conteudos",
    icon: "content",
  },
  {
    id: "cursos",
    slug: "cursos",
    title: "Capacitação em tecnologia",
    shortTitle: "Cursos",
    description:
      "Formação prática em IA, automação, criação de sites e desenvolvimento — para times e profissionais que querem usar a ferramenta, não só ouvir falar.",
    highlights: [
      "IA e automação no dia a dia",
      "Sites e sistemas do zero",
      "Workshops para equipes",
    ],
    outcomes: [
      "Time capacitado na ferramenta",
      "Prática aplicável na semana seguinte",
      "Menos medo de IA e automação",
    ],
    body: "Workshops e trilhas práticas: IA no dia a dia, automação de processos e construção de sites e sistemas. Formação que o time usa na segunda-feira.",
    href: "/cursos",
    icon: "courses",
  },
];
