import { createOgImage, ogContentType, ogSize } from "@/lib/og";
import { siteConfig } from "@/content/site";

export const alt = `${siteConfig.shortName}: ${siteConfig.slogan}`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return createOgImage({
    subtitle: siteConfig.slogan,
    eyebrow: "Tocantins · Cerrado · Tecnologia",
    brandWordmark: true,
  });
}
