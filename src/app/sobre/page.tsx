import type { Metadata } from "next";
import { AboutPage } from "@/components/sections/AboutPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, pageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Sobre",
  description:
    "Conheça a Cerratins Tecnologia, empresa de tecnologia do Tocantins: software, automação, IA e ecossistema digital.",
  shareDescription:
    "Empresa de tecnologia do Tocantins. Software, automação e IA com identidade do Cerrado.",
  path: "/sobre",
});

export default function SobreRoute() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/sobre",
          name: "Sobre",
          description: metadata.description as string,
        })}
      />
      <AboutPage />
    </>
  );
}
