export type Differential = {
  id: string;
  title: string;
  description: string;
};

export const differentials: Differential[] = [
  {
    id: "inovacao",
    title: "Inovação aplicada ao negócio",
    description:
      "Automação, IA e software moderno entram quando resolvem operação — custo, tempo, escala ou experiência. Sem teatro de inovação.",
  },
  {
    id: "engenharia",
    title: "Engenharia de ponta a ponta",
    description:
      "Do discovery à produção: arquitetura, integrações, observabilidade e evolução contínua. Produto vivo, não entrega descartável.",
  },
  {
    id: "ecossistema",
    title: "Ecossistema sob a mesma marca",
    description:
      "Sistemas, mídia, cursos e produtos digitais na mesma casa. O que construímos para você pode conversar com o que já existe no grupo.",
  },
  {
    id: "parceria",
    title: "Parceria técnica e humana",
    description:
      "Traduzimos decisão técnica em impacto de negócio. Você entende o porquê — e acompanha o resultado depois do go-live.",
  },
];
