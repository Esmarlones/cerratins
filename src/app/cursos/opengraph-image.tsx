import { createOgImage, ogContentType, ogSize } from "@/lib/og";
import { siteConfig } from "@/content/site";

export const alt = `Cursos | ${siteConfig.shortName}`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return createOgImage({
    title: "Capacitação em tecnologia",
    subtitle: "Trilhas práticas em IA, sites e sistemas. Em breve.",
    eyebrow: "Cursos · Cerratins",
  });
}
