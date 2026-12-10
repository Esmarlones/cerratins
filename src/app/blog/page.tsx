import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, pageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Conteúdos sobre tecnologia, IA, produtos digitais e o Cerrado digital. Blog em breve.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/blog",
          name: "Blog",
          description: metadata.description as string,
        })}
      />
      <ComingSoon
        title="Blog"
        description="Espaço reservado para artigos, bastidores e insights do ecossistema Cerratins. A rota já existe para a próxima fase."
      />
    </>
  );
}
