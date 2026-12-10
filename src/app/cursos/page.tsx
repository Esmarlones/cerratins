import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, pageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cursos",
  description:
    "Cursos de IA, criação de sites, Claude e desenvolvimento de sistemas e apps. Área de cursos em breve.",
  shareDescription:
    "Trilhas práticas em IA, sites e sistemas. Capacitação Cerratins em breve.",
  path: "/cursos",
});

export default function CursosPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/cursos",
          name: "Cursos",
          description: metadata.description as string,
        })}
      />
      <ComingSoon
        title="Cursos"
        description="A área de cursos fará parte do ecossistema Cerratins: trilhas práticas em IA, sites, Claude e criação de sistemas. Estrutura de rota já reservada."
      />
    </>
  );
}
