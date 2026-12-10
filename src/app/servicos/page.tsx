import type { Metadata } from "next";
import { ServicesPage } from "@/components/sections/ServicesPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Serviços",
  description:
    "Sistemas, automação, inteligência artificial, sites, conteúdos e capacitação da Cerratins Tecnologia.",
  shareDescription:
    "Sistemas, automação, IA, sites e capacitação com a engenharia Cerratins.",
  path: "/servicos",
});

export default function ServicosRoute() {
  return <ServicesPage />;
}
