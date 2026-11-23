export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

/** Nav enxuta — páginas + âncoras principais da home */
export const mainNav: NavItem[] = [
  { label: "Serviços", href: "/servicos" },
  { label: "Fluxo", href: "/#fluxo" },
  { label: "Marcas", href: "/#marcas" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/#contato" },
];

export const footerNav: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Serviços", href: "/servicos" },
  { label: "Cursos", href: "/cursos" },
  { label: "Sobre", href: "/sobre" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" },
];

export const headerCta = {
  label: "Fale com a gente",
  href: "/#contato",
} as const;
