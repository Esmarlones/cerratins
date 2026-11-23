export type ImpactMetric = {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
};

export const impactMetrics: ImpactMetric[] = [
  {
    id: "automacao",
    value: 70,
    suffix: "%",
    label: "menos retrabalho",
    detail: "em fluxos após automação bem desenhada",
  },
  {
    id: "integracoes",
    value: 40,
    suffix: "+",
    label: "integrações possíveis",
    detail: "APIs, ERPs, CRMs, WhatsApp e dados",
  },
  {
    id: "entrega",
    value: 4,
    suffix: "x",
    label: "ciclos mais curtos",
    detail: "com entrega iterativa e validação contínua",
  },
  {
    id: "marcas",
    value: 6,
    suffix: "",
    label: "marcas no ecossistema",
    detail: "produtos digitais sob a mesma engenharia",
  },
];

export const impactSection = {
  id: "impacto",
  eyebrow: "01 · Impacto",
  title: "Resultado que a operação sente",
  lead: "Antes do discurso: números e efeitos que a tecnologia precisa entregar.",
} as const;
