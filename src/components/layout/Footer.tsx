import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { SocialIcons } from "@/components/layout/SocialIcons";
import { Container } from "@/components/ui/Container";
import { footerNav } from "@/content/navigation";
import { siteConfig } from "@/content/site";

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-border bg-panel text-foreground backdrop-blur-md">
      <Container className="relative py-14 sm:py-16 md:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <Logo tone="phase" />
            <p className="font-display mt-6 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
              {siteConfig.slogan}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-nevoa">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:flex sm:gap-16">
            <div>
              <p className="mb-4 font-mono text-[10px] font-medium tracking-[0.18em] text-nevoa uppercase">
                Navegar
              </p>
              <ul className="space-y-2.5">
                {footerNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-nevoa transition-colors hover:text-verde"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 font-mono text-[10px] font-medium tracking-[0.18em] text-nevoa uppercase">
                Contato
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="block text-sm text-nevoa transition-colors hover:text-dourado"
              >
                {siteConfig.email}
              </a>
              <p className="mt-2 text-sm text-nevoa/80">
                {siteConfig.address.region}, {siteConfig.address.country}
              </p>
              <SocialIcons className="mt-6" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-nevoa sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {siteConfig.legalName}
          </p>
          <p>Tecnologia com raiz no Cerrado</p>
        </div>
      </Container>
    </footer>
  );
}
