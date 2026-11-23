import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Conteúdos sobre tecnologia, IA, produtos digitais e o Cerrado digital. Blog em breve.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <ComingSoon
      title="Blog"
      description="Espaço reservado para artigos, bastidores e insights do ecossistema Cerratins. A rota já existe para a próxima fase."
    />
  );
}
