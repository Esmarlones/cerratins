export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "faq-1",
    question: "A Cerratins é só uma agência de sites?",
    answer:
      "Não. Somos uma empresa de tecnologia: desenvolvemos sistemas, automações, soluções com IA, sites, conteúdos digitais e capacitação. Site é uma frente — não a única.",
  },
  {
    id: "faq-2",
    question: "O que vocês automatizam na prática?",
    answer:
      "Fluxos repetitivos entre sistemas (ERP, CRM, planilhas, WhatsApp, e-mail), coleta e organização de dados, disparos, filas de atendimento e integrações via API. O objetivo é cortar retrabalho e erro humano.",
  },
  {
    id: "faq-3",
    question: "Vocês trabalham com inteligência artificial?",
    answer:
      "Sim — de forma aplicada: assistentes internos, chatbots, análise de documentos, geração assistida de conteúdo e agentes que disparam ações no seu processo. Sempre com escopo, privacidade e métrica de resultado.",
  },
  {
    id: "faq-4",
    question: "Atendem só no Tocantins?",
    answer:
      "Nascemos no Tocantins e temos raiz no Cerrado, mas entregamos projetos remotos em todo o Brasil. O essencial é alinhamento de visão e comunicação clara.",
  },
  {
    id: "faq-5",
    question: "Como funciona o orçamento?",
    answer:
      "Começamos com uma conversa para entender processo, sistemas atuais e prioridades. Em seguida enviamos proposta objetiva — escopo, prazo e próximo passo — sem surpresa no meio do caminho.",
  },
  {
    id: "faq-6",
    question: "Vocês fazem manutenção e evolução depois?",
    answer:
      "Sim. Software e automação precisam acompanhar o negócio. Oferecemos suporte, melhorias, novos fluxos e evolução contínua conforme a operação pede.",
  },
];

export const faqSection = {
  id: "faq",
  eyebrow: "09 · FAQ",
  title: "Perguntas frequentes",
  lead: "Respostas diretas sobre tecnologia, automação, IA e como trabalhamos.",
} as const;
