import { createOgImage, ogContentType, ogSize } from "@/lib/og";
import { siteConfig } from "@/content/site";

export const alt = `Contato | ${siteConfig.shortName}`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return createOgImage({
    title: "Vamos conversar",
    subtitle: "Conte o desafio. Respondemos com diagnóstico claro.",
    eyebrow: "Contato · Cerratins",
  });
}
