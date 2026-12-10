import { createOgImage, ogContentType, ogSize } from "@/lib/og";
import { siteConfig } from "@/content/site";

export const alt = `Sobre | ${siteConfig.shortName}`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return createOgImage({
    title: "Tecnologia do Cerrado",
    subtitle: "Empresa de tecnologia do Tocantins, com engenharia e identidade próprias.",
    eyebrow: "Sobre · Cerratins",
  });
}
