import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { socialLinks } from "@/content/social";
import { absoluteUrl } from "@/lib/utils";

type BuildMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  /** Texto curto para WhatsApp / redes (se omitido, usa description). */
  shareDescription?: string;
};

function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  noIndex = false,
  shareDescription,
}: BuildMetadataInput = {}): Metadata {
  const isHome = !title;
  const fullTitle = title
    ? `${title} | ${siteConfig.shortName}`
    : `${siteConfig.name} | ${siteConfig.slogan}`;

  /** Título mais curto e forte no card do WhatsApp. */
  const shareTitle = title
    ? `${title} · ${siteConfig.shortName}`
    : `${siteConfig.shortName} · ${siteConfig.slogan}`;

  const ogDescription = truncate(
    shareDescription ??
      (isHome
        ? "Sistemas, automação e IA com engenharia clara. Tecnologia do Tocantins para o seu negócio."
        : description),
    160,
  );

  const url = absoluteUrl(path);

  return {
    metadataBase: new URL(siteConfig.url),
    title: fullTitle,
    description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "technology",
    keywords: [
      "Cerratins",
      "Tecnologia",
      "Tocantins",
      "Cerrado",
      "desenvolvimento de sistemas",
      "automação de processos",
      "inteligência artificial",
      "integrações",
      "criação de sites",
      "marketing digital",
      "cursos de IA",
      "Palmas",
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: shareTitle,
      description: ogDescription,
      countryName: "Brasil",
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: ogDescription,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    email: siteConfig.email,
    slogan: siteConfig.slogan,
    description: siteConfig.description,
    logo: absoluteUrl("/brand/simbolo-color.svg"),
    image: absoluteUrl("/opengraph-image"),
    areaServed: {
      "@type": "AdministrativeArea",
      name: siteConfig.address.region,
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    sameAs: socialLinks.map((link) => link.href),
  };
}
