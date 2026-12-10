import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, pageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contato",
  description:
    "Fale com a Cerratins Tecnologia. Formulário, WhatsApp e e-mail para o próximo passo do seu projeto.",
  shareDescription:
    "Fale com a Cerratins. Conte o desafio e receba um próximo passo claro.",
  path: "/contato",
});

export default function ContatoPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/contato",
          name: "Contato",
          description: metadata.description as string,
        })}
      />
      <div className="pt-16">
        <Contact />
      </div>
    </>
  );
}
