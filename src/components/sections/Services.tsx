import Link from "next/link";
import { services, servicesSection } from "@/content/services";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

export function Services() {
  return (
    <Section id="servicos" ariaLabelledBy="services-title" fullBleed>
      <Container wide className="section-pad">
        <Reveal variant="emerge">
          <SectionHeading
            eyebrow={servicesSection.eyebrow}
            title={servicesSection.title}
            lead={servicesSection.lead}
            titleId="services-title"
            large
          />
        </Reveal>

        <ul className="space-y-3">
          {services.map((service, index) => (
            <Reveal
              key={service.id}
              as="li"
              delay={0.05 * index}
              variant="glow"
            >
              <Link
                href={service.href}
                className="read-surface group grid gap-3 rounded-md px-5 py-7 transition-[border-color] sm:py-8 md:grid-cols-[5rem_1fr_auto] md:items-baseline md:gap-10 md:px-6"
              >
                <span className="font-display text-sm font-semibold tracking-tight text-dourado">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-dourado sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-nevoa sm:text-base">
                    {service.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-nevoa transition-all group-hover:translate-x-1 group-hover:text-dourado">
                  Ver
                  <span aria-hidden>→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
