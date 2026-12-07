export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Serviços", href: "/servicos" },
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
  label: "Falar conosco",
  href: "/#contato",
} as const;
