export type Capability = {
  id: string;
  label: string;
  prompt: string;
  response: string;
  tags: string[];
};

export const capabilities: Capability[] = [
  {
    id: "ops",
    label: "Operação",
    prompt: "Como eliminar planilha e retrabalho no atendimento?",
    response:
      "Mapeamos o fluxo atual, conectamos WhatsApp, CRM e ERP e orquestramos filas, status e alertas. O time deixa de copiar dado — e passa a decidir com o processo já rodando.",
    tags: ["Automação", "Integrações", "WhatsApp"],
  },
  {
    id: "ia",
    label: "IA aplicada",
    prompt: "Onde a IA gera resultado de verdade no meu negócio?",
    response:
      "Assistentes internos, leitura de documentos, triagem de demandas e copilots que disparam ações no sistema. Sem chatbot genérico: escopo, privacidade e métrica de acerto.",
    tags: ["LLMs", "Agentes", "Documentos"],
  },
  {
    id: "produto",
    label: "Produto",
    prompt: "Preciso de um sistema que cresça comigo. Por onde começo?",
    response:
      "Arquitetura modular: núcleo leve, APIs claras e módulos sob demanda. Você entra em produção cedo e evolui sem reescrever o produto a cada trimestre.",
    tags: ["Software", "APIs", "Escala"],
  },
  {
    id: "marca",
    label: "Presença",
    prompt: "Como a marca digital acompanha a tecnologia que entregamos?",
    response:
      "Site e narrativa com a mesma precisão do software: performance, SEO e conversão. A Cerratins assina produto e presença — sem visual genérico de template.",
    tags: ["Sites", "Conversão", "Marca"],
  },
];

export const capabilitySection = {
  id: "laboratorio",
  eyebrow: "04 · Laboratório",
  title: "Pergunte. Veja como pensamos",
  lead: "Escolha um cenário real — mostramos a resposta de engenharia que levamos para a mesa.",
} as const;
