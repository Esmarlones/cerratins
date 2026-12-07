"use client";

import Image from "next/image";
import { brands, brandsSection } from "@/content/brands";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function Brands() {
  return (
    <Section
      id={brandsSection.id}
      ariaLabelledBy="brands-title"
      fullBleed
      className="section-pad"
    >
      <Container wide>
        <Reveal variant="emerge">
          <div className="read-block max-w-3xl">
            <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-nevoa uppercase">
              {brandsSection.eyebrow}
            </p>
            <h2
              id="brands-title"
              className="font-display text-section max-w-3xl font-bold tracking-tight text-balance text-foreground"
            >
              {brandsSection.title}
            </h2>
          </div>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {brands.map((brand, index) => (
            <Reveal key={brand.id} as="li" delay={0.04 * index} variant="glow">
              <BrandLogo brand={brand} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

function BrandLogo({ brand }: { brand: (typeof brands)[number] }) {
  const image = (
    <Image
      src={brand.logo}
      alt={`Logo ${brand.name}`}
      width={320}
      height={160}
      className="h-auto max-h-14 w-full object-contain transition-transform duration-500 group-hover:scale-[1.04] sm:max-h-16"
      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 14vw"
    />
  );

  const className = cn(
    "group flex h-28 items-center justify-center rounded-md border border-border px-4 py-5 outline-none transition-colors sm:h-32 sm:px-5",
    brand.href && "hover:border-dourado/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  );

  if (brand.href) {
    return (
      <a
        href={brand.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={{ backgroundColor: brand.panel }}
        aria-label={brand.name}
      >
        {image}
      </a>
    );
  }

  return (
    <div className={className} style={{ backgroundColor: brand.panel }}>
      {image}
    </div>
  );
}
