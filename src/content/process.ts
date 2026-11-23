export type ProcessStep = {
  id: string;
  step: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    id: "descoberta",
    step: "01",
    title: "Diagnóstico",
    description:
      "Mapeamos processos, dados, sistemas e gargalos. Antes do código, entendemos onde a automação e a tecnologia realmente pagam o investimento.",
  },
  {
    id: "desenho",
    step: "02",
    title: "Arquitetura e desenho",
    description:
      "Definimos stack, integrações, fluxos e experiência. Você valida o mapa — APIs, automações, IA e interface — antes da construção acelerar.",
  },
  {
    id: "construcao",
    step: "03",
    title: "Construção iterativa",
    description:
      "Entregas curtas, ambiente de teste e métricas. Priorizamos o que reduz atrito primeiro e evoluímos com feedback real da operação.",
  },
  {
    id: "lancamento",
    step: "04",
    title: "Go-live e evolução",
    description:
      "Publicamos com segurança, treinamos o time e seguimos otimizando: novos fluxos, agentes de IA, integrações e features conforme o negócio cresce.",
  },
];
