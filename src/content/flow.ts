export type FlowNode = {
  id: string;
  label: string;
  kind: "input" | "process" | "ai" | "output";
  detail: string;
};

export const flowNodes: FlowNode[] = [
  {
    id: "demanda",
    label: "Demanda",
    kind: "input",
    detail: "O sinal chega: pedido, mensagem, formulário ou evento do negócio.",
  },
  {
    id: "ingestao",
    label: "Ingestão",
    kind: "process",
    detail: "Dados entram limpos — APIs, filas e contexto no mesmo trilho.",
  },
  {
    id: "ia",
    label: "IA / Regras",
    kind: "ai",
    detail: "Decisão assistida: classificar, priorizar, sugerir o próximo passo.",
  },
  {
    id: "sistema",
    label: "Sistema",
    kind: "process",
    detail: "A ação roda no software certo — ERP, app, CRM ou portal.",
  },
  {
    id: "resultado",
    label: "Resultado",
    kind: "output",
    detail: "Feedback volta para a operação: status, métrica e aprendizado.",
  },
];

export const flowSection = {
  id: "fluxo",
  eyebrow: "Arquitetura viva",
  title: "Do sinal à ação",
  lead: "Enquanto você rola, o circuito se completa — captura, decisão, execução e feedback.",
} as const;
