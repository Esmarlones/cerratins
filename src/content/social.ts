export type SocialLink = {
  id: string;
  label: string;
  href: string;
  /** Ícone mapeado no componente SocialIcons */
  icon: "instagram" | "linkedin" | "youtube" | "github";
};

export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/cerratins",
    icon: "instagram",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/company/cerratins",
    icon: "linkedin",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://youtube.com/@cerratins",
    icon: "youtube",
  },
];
