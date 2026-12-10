import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { buildMetadata } from "@/lib/seo";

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
    <div className="pt-16">
      <Contact />
    </div>
  );
}
