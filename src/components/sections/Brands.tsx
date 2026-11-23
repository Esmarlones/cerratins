"use client";

import Image from "next/image";
import { brands, brandsSection } from "@/content/brands";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const logoFrame = {
  md: {
    padding: "px-6 py-8 sm:px-8",
    image: "max-h-[7.5rem] sm:max-h-[8.5rem]",
  },
  lg: {
    padding: "px-4 py-5 sm:px-5",
    image: "max-h-[10.5rem] sm:max-h-[12rem]",
  },
  xl: {
    padding: "px-2 py-3 sm:px-3 sm:py-4",
    image: "max-h-[13.5rem] sm:max-h-[16rem]",
  },
  "2xl": {
    padding: "px-1 py-2 sm:px-2 sm:py-3",
    image: "max-h-[15.5rem] sm:max-h-[18rem]",
  },
} as const;

export function Brands() {
  return (
    <Section
      id={brandsSection.id}
      ariaLabelledBy="brands-title"
      fullBleed
      className="section-pad"
    >
      <Container wide>
        <Reveal>
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-cerrado uppercase sm:mb-4 sm:gap-3 sm:text-[11px] sm:tracking-[0.28em]">
            <span
              aria-hidden
              className="h-px w-6 bg-gradient-to-r from-folha via-ouro to-terracota sm:w-8"
            />
            {brandsSection.eyebrow}
          </p>
          <h2
            id="brands-title"
            className="font-display text-section max-w-3xl font-semibold tracking-tight text-balance"
          >
            {brandsSection.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
            {brandsSection.lead}
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {brands.map((brand, index) => (
            <Reveal key={brand.id} as="li" delay={0.05 * index}>
              <BrandCard brand={brand} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

function BrandCard({ brand }: { brand: (typeof brands)[number] }) {
  const frame = logoFrame[brand.logoSize ?? "md"];

  const body = (
    <>
      <div
        className={cn(
          "relative flex aspect-[16/10] items-center justify-center overflow-hidden",
          frame.padding,
        )}
        style={{ backgroundColor: brand.panel }}
      >
        <Image
          src={brand.logo}
          alt={`Logo ${brand.name}`}
          width={480}
          height={300}
          className={cn(
            "relative z-10 h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]",
            frame.image,
          )}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-border bg-panel/80 px-5 py-5 sm:px-6 sm:py-6">
        <p className="font-mono text-[10px] tracking-[0.2em] text-terracota uppercase">
          {brand.tagline}
        </p>
        <h3 className="font-display mt-2 text-xl font-semibold tracking-tight">
          {brand.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {brand.description}
        </p>
      </div>
    </>
  );

  const className = cn(
    "group flex h-full flex-col overflow-hidden rounded-3xl border border-border outline-none transition-[transform,box-shadow] duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:rounded-[1.75rem]",
    brand.href && "hover:-translate-y-0.5 hover:shadow-soft",
  );

  if (brand.href) {
    return (
      <a
        href={brand.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {body}
      </a>
    );
  }

  return <div className={className}>{body}</div>;
}
