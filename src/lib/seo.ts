import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { socialLinks } from "@/content/social";
import { absoluteUrl } from "@/lib/utils";

export type IndexedPage = {
  path: string;
  name: string;
  description: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
};

/** Páginas canônicas usadas no sitemap, schema e sitelinks. */
export const indexedPages: IndexedPage[] = [
  {
    path: "/",
    name: "Início",
    description: siteConfig.description,
    priority: 1,
    changeFrequency: "weekly",
  },
  {
    path: "/servicos",
    name: "Serviços",
    description:
      "Sistemas, automação, inteligência artificial, sites, conteúdos e capacitação da Cerratins.",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/sobre",
    name: "Sobre",
    description:
      "Conheça a Cerratins Tecnologia, empresa de tecnologia do Tocantins.",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/contato",
    name: "Contato",
    description:
      "Fale com a Cerratins. Formulário, WhatsApp e e-mail para o próximo passo.",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/cursos",
    name: "Cursos",
    description:
      "Capacitação em IA, sites e sistemas. Trilhas práticas da Cerratins.",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    path: "/blog",
    name: "Blog",
    description:
      "Conteúdos sobre tecnologia, IA e produtos digitais do ecossistema Cerratins.",
    priority: 0.6,
    changeFrequency: "weekly",
  },
];

type BuildMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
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
  /** Marca primeiro no SERP: ajuda busca por "Cerratins". */
  const fullTitle = title
    ? `${title} | ${siteConfig.shortName}`
    : `${siteConfig.shortName} | ${siteConfig.slogan}`;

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
  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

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
      "Cerratins Tecnologia",
      "empresa de tecnologia Tocantins",
      "tecnologia Palmas",
      "Cerrado",
      "desenvolvimento de sistemas",
      "automação de processos",
      "inteligência artificial",
      "integrações",
      "criação de sites",
      "marketing digital",
      "cursos de IA",
      "Palmas",
      "Tocantins",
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
    verification: googleVerification
      ? { google: googleVerification }
      : undefined,
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function breadcrumbJsonLd(
  crumbs: Array<{ name: string; path: string }>,
) {
  return {
    "@type": "BreadcrumbList",
    "@id": absoluteUrl(`${crumbs[crumbs.length - 1]?.path ?? "/"}#breadcrumb`),
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

/** Grafo JSON-LD: Organization + WebSite + navegação principal. */
export function siteJsonLdGraph() {
  const orgId = `${siteConfig.url}/#organization`;
  const websiteId = `${siteConfig.url}/#website`;
  const navPages = indexedPages.filter((page) => page.path !== "/");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.name,
        alternateName: [siteConfig.shortName, "Cerratins Tecnologia"],
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        email: siteConfig.email,
        slogan: siteConfig.slogan,
        description: siteConfig.description,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/brand/simbolo-color.svg"),
          width: 200,
          height: 200,
        },
        image: absoluteUrl("/opengraph-image"),
        areaServed: [
          {
            "@type": "AdministrativeArea",
            name: "Tocantins",
          },
          {
            "@type": "Country",
            name: "Brasil",
          },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Palmas",
          addressRegion: siteConfig.address.region,
          addressCountry: "BR",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: siteConfig.email,
            availableLanguage: ["Portuguese"],
            areaServed: "BR",
          },
        ],
        sameAs: socialLinks.map((link) => link.href),
        knowsAbout: [
          "desenvolvimento de software",
          "automação de processos",
          "inteligência artificial",
          "produtos digitais",
          "capacitação em tecnologia",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.url,
        name: siteConfig.name,
        alternateName: siteConfig.shortName,
        description: siteConfig.description,
        inLanguage: "pt-BR",
        publisher: { "@id": orgId },
        copyrightHolder: { "@id": orgId },
        isAccessibleForFree: true,
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#main-navigation`,
        name: "Navegação principal Cerratins",
        numberOfItems: navPages.length,
        itemListElement: navPages.map((page, index) => ({
          "@type": "SiteNavigationElement",
          position: index + 1,
          name: page.name,
          description: page.description,
          url: absoluteUrl(page.path),
        })),
      },
    ],
  };
}

/** @deprecated use siteJsonLdGraph */
export function organizationJsonLd() {
  return siteJsonLdGraph();
}

export function pageJsonLd(options: {
  path: string;
  name: string;
  description?: string;
  crumbs?: Array<{ name: string; path: string }>;
}) {
  const pageUrl = absoluteUrl(options.path);
  const crumbs = options.crumbs ?? [
    { name: "Início", path: "/" },
    { name: options.name, path: options.path },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${options.name} | ${siteConfig.shortName}`,
        description: options.description,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#organization` },
        inLanguage: "pt-BR",
      },
      breadcrumbJsonLd(crumbs),
    ],
  };
}
