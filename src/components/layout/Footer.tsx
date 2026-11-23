import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { SocialIcons } from "@/components/layout/SocialIcons";
import { Container } from "@/components/ui/Container";
import { footerNav } from "@/content/navigation";
import { siteConfig } from "@/content/site";

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px neon-line opacity-90"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle,var(--brand-ouro)_0%,transparent_70%)] opacity-30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,var(--brand-folha)_0%,transparent_70%)] opacity-25 blur-3xl"
      />

      <Container className="relative py-12 sm:py-16 md:py-20">
        <div className="flex flex-col gap-10 sm:gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <Logo tone="light" />
            <p className="font-display mt-5 text-xl leading-tight font-semibold tracking-tight sm:mt-6 sm:text-3xl">
              {siteConfig.slogan}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{siteConfig.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:flex sm:flex-row sm:gap-16">
            <div>
              <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-cerrado uppercase">
                Navegar
              </p>
              <ul className="space-y-2">
                {footerNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-terracota"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-cerrado uppercase">
                Contato
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="block text-sm text-muted-foreground transition-colors hover:text-terracota"
              >
                {siteConfig.email}
              </a>
              <p className="mt-2 text-sm text-muted-foreground">
                {siteConfig.address.region}, {siteConfig.address.country}
              </p>
              <SocialIcons className="mt-5" />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 text-xs text-muted-foreground sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
          <p>
            © {COPYRIGHT_YEAR} {siteConfig.legalName}
          </p>
          <p className="font-mono tracking-[0.14em] uppercase sm:tracking-[0.18em]">
            Cerrado Vivo · Tocantins
          </p>
        </div>
      </Container>
    </footer>
  );
}
