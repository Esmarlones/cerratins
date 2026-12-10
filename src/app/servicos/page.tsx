import type { Metadata } from "next";
import { ServicesPage } from "@/components/sections/ServicesPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, pageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Serviços",
  description:
    "Sistemas, automação, inteligência artificial, sites, conteúdos e capacitação da Cerratins Tecnologia.",
  shareDescription:
    "Sistemas, automação, IA, sites e capacitação com a engenharia Cerratins.",
  path: "/servicos",
});

export default function ServicosRoute() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/servicos",
          name: "Serviços",
          description: metadata.description as string,
        })}
      />
      <ServicesPage />
    </>
  );
}
