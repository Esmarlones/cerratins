import { createOgImage, ogContentType, ogSize } from "@/lib/og";
import { siteConfig } from "@/content/site";

export const alt = `${siteConfig.shortName}: ${siteConfig.slogan}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage({
    title: siteConfig.shortName,
    subtitle: siteConfig.slogan,
    eyebrow: "Tocantins · Cerrado · Tecnologia",
  });
}
