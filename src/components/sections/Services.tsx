import Link from "next/link";
import { services, servicesSection } from "@/content/services";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { Container } from "@/components/ui/Container";

export function Services() {
  return (
    <Section id="servicos" ariaLabelledBy="services-title" fullBleed>
      <div className="border-y border-border bg-gradient-to-b from-ceu/70 to-areia/40">
        <Container wide className="section-pad">
          <Reveal>
            <SectionHeading
              eyebrow={servicesSection.eyebrow}
              title={servicesSection.title}
              lead={servicesSection.lead}
              titleId="services-title"
              large
            />
          </Reveal>

          <ul className="divide-y divide-border border-t border-border">
            {services.map((service, index) => (
              <Reveal key={service.id} as="li" delay={0.05 * index}>
                <Link
                  href={service.href}
                  className="group grid gap-4 py-8 transition-colors sm:gap-6 sm:py-10 md:grid-cols-[88px_1fr_auto] md:items-center md:gap-10 md:py-12"
                >
                  <div className="flex items-start gap-4 md:block">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-folha/30 bg-white text-folha shadow-glow transition-transform duration-500 group-hover:scale-105 sm:h-16 sm:w-16 sm:rounded-2xl">
                      <ServiceIcon name={service.icon} />
                    </div>

                    <div className="min-w-0 flex-1 md:hidden">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-mono text-xs text-cerrado/80">
                          0{index + 1}
                        </span>
                        <h3 className="font-display text-xl font-semibold tracking-tight">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="mb-3 hidden flex-wrap items-baseline gap-3 md:flex">
                      <span className="font-mono text-xs text-cerrado/80">
                        0{index + 1}
                      </span>
                      <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                        {service.title}
                      </h3>
                    </div>
                    <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {service.description}
                    </p>
                    <ul className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-xs text-foreground/80 sm:text-sm"
                        >
                          <span className="mr-2 text-terracota">▸</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-medium text-terracota transition-transform duration-300 group-hover:translate-x-1">
                    Explorar
                    <span aria-hidden>→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </div>
    </Section>
  );
}
