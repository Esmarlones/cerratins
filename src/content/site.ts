export const siteConfig = {
  name: "Cerratins Tecnologia",
  shortName: "Cerratins",
  legalName: "Cerratins Tecnologia",
  slogan: "Tecnologia que nasce no Cerrado",
  tagline:
    "Software, automação, IA e produtos digitais, do Tocantins para o que o seu negócio precisa agora.",
  description:
    "Cerratins Tecnologia é a empresa de tecnologia do Tocantins. Desenvolvemos sistemas, automações, inteligência artificial, sites, conteúdos digitais e capacitação, com inovação aplicada e identidade do Cerrado.",
  locale: "pt_BR",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://cerratins.com.br",
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
    "7ynB_LYfxNwM_EegP_bEkqt6q8sVZPmfmwA5sHkY8sY",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contato@cerratins.com.br",
  whatsapp: {
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5563999999999",
    defaultMessage:
      process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ??
      "Olá! Vim pelo site da Cerratins e gostaria de conversar sobre tecnologia.",
  },
  address: {
    region: "Tocantins",
    country: "Brasil",
  },
  foundingConcept: {
    cerrado: "Cerrado",
    tocantins: "Tocantins",
    meaning:
      "O nome une o bioma Cerrado à inovação tecnológica do Tocantins. Tudo o que entregamos é assinado por essa marca-mãe.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
