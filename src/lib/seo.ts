import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { socialLinks } from "@/content/social";
import { absoluteUrl } from "@/lib/utils";

type BuildMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  noIndex = false,
}: BuildMetadataInput = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${siteConfig.shortName}`
    : `${siteConfig.name} | ${siteConfig.slogan}`;

  const url = absoluteUrl(path);

  return {
    metadataBase: new URL(siteConfig.url),
    title: fullTitle,
    description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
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
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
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
