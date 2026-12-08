import Link from "next/link";
import { services, servicesSection } from "@/content/services";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function Services() {
  const [featured, ...rest] = services;
  const secondary = rest.slice(0, 2);
  const remaining = rest.slice(2);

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

        {/* Destaque: primeira frente em escala hero */}
        <Reveal variant="glow">
          <FeaturedService service={featured} index={0} />
        </Reveal>

        {/* Par secundário: duas colunas com mais corpo */}
        <ul className="mt-4 grid gap-4 lg:mt-5 lg:grid-cols-2">
          {secondary.map((service, i) => (
            <Reveal key={service.id} as="li" delay={0.06 * i} variant="glow">
              <SecondaryService service={service} index={i + 1} />
            </Reveal>
          ))}
        </ul>

        {/* Índice das demais frentes */}
        <ul className="mt-4 grid gap-4 sm:mt-5">
          {remaining.map((service, i) => (
            <Reveal key={service.id} as="li" delay={0.05 * i} variant="glow">
              <IndexService service={service} index={i + 3} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

type ItemProps = {
  service: (typeof services)[number];
  index: number;
};

function FeaturedService({ service, index }: ItemProps) {
  return (
    <Link
      href={service.href}
      className={cn(
        "read-surface group relative block rounded-md",
        "px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12",
        "transition-[border-color,transform] duration-500",
        "hover:border-dourado/45",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <div className="absolute -top-24 -right-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--dourado-fill)_22%,transparent)_0%,transparent_70%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14">
        <div>
          <ServiceMeta index={index} service={service} large />
          <h3 className="font-display mt-5 max-w-xl overflow-visible pr-[0.06em] pl-[0.02em] text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.08] font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-dourado">
            {service.title}
          </h3>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-nevoa sm:text-lg">
            {service.description}
          </p>
          <ExploreLabel className="mt-8" />
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1 lg:gap-10">
          <HighlightList
            label="Entregas"
            items={service.highlights}
            accent="dourado"
          />
          <HighlightList
            label="Resultado"
            items={service.outcomes}
            accent="muted"
          />
        </div>
      </div>
    </Link>
  );
}

function SecondaryService({ service, index }: ItemProps) {
  return (
    <Link
      href={service.href}
      className={cn(
        "read-surface group flex h-full flex-col rounded-md px-5 py-7 sm:px-6 sm:py-8",
        "transition-[border-color] duration-300 hover:border-dourado/45",
      )}
    >
      <ServiceMeta index={index} service={service} />
      <h3 className="font-display mt-5 text-2xl leading-tight font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-dourado sm:text-[1.75rem]">
        {service.title}
      </h3>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-nevoa sm:text-base">
        {service.description}
      </p>
      <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
        {service.highlights.slice(0, 3).map((item) => (
          <li
            key={item}
            className="flex gap-2.5 text-sm leading-snug text-foreground/90"
          >
            <span
              aria-hidden
              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-dourado"
            />
            {item}
          </li>
        ))}
      </ul>
      <ExploreLabel className="mt-6" />
    </Link>
  );
}

function IndexService({ service, index }: ItemProps) {
  return (
    <Link
      href={service.href}
      className={cn(
        "read-surface group grid gap-4 rounded-md px-5 py-6 sm:px-6 sm:py-7",
        "md:grid-cols-[7rem_minmax(0,1fr)_auto] md:items-start md:gap-8",
        "transition-[border-color] duration-300 hover:border-dourado/45",
      )}
    >
      <div className="flex items-center gap-3 text-dourado md:pt-1">
        <span className="font-display text-sm font-semibold tracking-tight">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-foreground/80 transition-colors group-hover:text-dourado">
          <ServiceIcon name={service.icon} />
        </span>
      </div>

      <div className="min-w-0">
        <p className="font-mono text-[10px] tracking-[0.2em] text-nevoa uppercase">
          {service.shortTitle}
        </p>
        <h3 className="font-display mt-2 text-xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-dourado sm:text-2xl">
          {service.title}
        </h3>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-nevoa sm:text-base">
          {service.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {service.highlights.slice(0, 2).map((item) => (
            <li
              key={item}
              className="text-sm text-foreground/90 before:mr-2 before:text-dourado before:content-['·']"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <ExploreLabel className="md:justify-self-end md:pt-1" />
    </Link>
  );
}

function ServiceMeta({
  index,
  service,
  large = false,
}: ItemProps & { large?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={cn(
          "font-display font-semibold tracking-tight text-dourado",
          large ? "text-base sm:text-lg" : "text-sm",
        )}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="font-mono text-[10px] tracking-[0.22em] text-nevoa uppercase sm:text-[11px]">
        {service.shortTitle}
      </span>
      <span className="ml-auto text-foreground/55 transition-colors duration-300 group-hover:text-dourado sm:ml-3">
        <ServiceIcon name={service.icon} />
      </span>
    </div>
  );
}

function HighlightList({
  label,
  items,
  accent,
}: {
  label: string;
  items: string[];
  accent: "dourado" | "muted";
}) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-[0.2em] text-nevoa uppercase">
        {label}
      </p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className={cn(
              "border-l-2 pl-3 text-sm leading-relaxed text-foreground/90",
              accent === "dourado" ? "border-dourado/55" : "border-border",
            )}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExploreLabel({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-sm font-medium text-nevoa transition-all duration-300",
        "group-hover:translate-x-1 group-hover:text-dourado",
        className,
      )}
    >
      Explorar
      <span aria-hidden>→</span>
    </span>
  );
}
