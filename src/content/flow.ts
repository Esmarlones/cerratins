export type FlowNode = {
  id: string;
  label: string;
  kind: "input" | "process" | "ai" | "output";
};

export const flowNodes: FlowNode[] = [
  { id: "demanda", label: "Demanda", kind: "input" },
  { id: "ingestao", label: "Ingestão", kind: "process" },
  { id: "ia", label: "IA / Regras", kind: "ai" },
  { id: "sistema", label: "Sistema", kind: "process" },
  { id: "resultado", label: "Resultado", kind: "output" },
];

export const flowSection = {
  id: "fluxo",
  eyebrow: "03 · Arquitetura viva",
  title: "Do sinal à ação",
  lead: "Assim enxergamos automação e IA: captura, decisão, execução e feedback no mesmo circuito.",
} as const;
