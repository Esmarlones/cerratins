import { socialLinks } from "@/content/social";
import { cn } from "@/lib/utils";

const icons = {
  instagram: (
    <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm8.2 2.2h.01M12 8.2A3.8 3.8 0 1 0 12 15.8 3.8 3.8 0 0 0 12 8.2Z" />
  ),
  linkedin: (
    <path d="M6.5 9.5V18M6.5 6.2v.01M10.5 18v-5.2c0-1.4.9-2.3 2.2-2.3 1.2 0 1.8.8 1.8 2.3V18M14.5 10.5c2.2 0 3.5 1.4 3.5 4V18" />
  ),
  youtube: (
    <path d="M22 12s0-3.2-.4-4.7a2.8 2.8 0 0 0-2-2C17.8 5 12 5 12 5s-5.8 0-7.6.3a2.8 2.8 0 0 0-2 2C2 8.8 2 12 2 12s0 3.2.4 4.7a2.8 2.8 0 0 0 2 2C6.2 19 12 19 12 19s5.8 0 7.6-.3a2.8 2.8 0 0 0 2-2C22 15.2 22 12 22 12ZM10 15.2V8.8l5.2 3.2L10 15.2Z" />
  ),
  github: (
    <path d="M9 19c-4 1.5-4-2-6-2m12 5v-3.9a3.4 3.4 0 0 0-1-2.6c3.2-.4 6.5-1.6 6.5-7A5.4 5.4 0 0 0 18 4.8 5 5 0 0 0 17.9 1S16.7.7 14 2.6a12.3 12.3 0 0 0-6 0C5.3.7 4.1 1 4.1 1A5 5 0 0 0 4 4.8 5.4 5.4 0 0 0 2.5 8.7c0 5.4 3.3 6.6 6.4 7A3.4 3.4 0 0 0 8 18.1V22" />
  ),
} as const;

type SocialIconsProps = {
  className?: string;
};

export function SocialIcons({ className }: SocialIconsProps) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socialLinks.map((item) => (
        <li key={item.id}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-ouro/50 hover:text-ouro"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              {icons[item.icon]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
