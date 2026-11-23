import { differentials } from "@/content/differentials";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

export function Differentials() {
  return (
    <Section
      id="diferenciais"
      ariaLabelledBy="differentials-title"
      fullBleed
      className="relative overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,var(--glow),transparent_50%)]"
      />

      <Container wide className="section-pad relative">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-cerrado uppercase sm:mb-4 sm:gap-3 sm:text-[11px] sm:tracking-[0.28em]">
                <span
                  aria-hidden
                  className="h-px w-6 bg-gradient-to-r from-folha via-ouro to-terracota sm:w-8"
                />
                06 · Diferenciais
              </p>
              <h2
                id="differentials-title"
                className="font-display text-section font-semibold tracking-tight text-balance"
              >
                Por que a Cerratins
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
                Inovação aplicada, engenharia séria e parceria depois do go-live —
                com raiz no Cerrado.
              </p>
            </div>
          </Reveal>

          <ul className="space-y-0">
            {differentials.map((item, index) => (
              <Reveal key={item.id} as="li" delay={0.06 * index}>
                <article className="border-t border-border py-6 first:border-t-0 first:pt-0 sm:py-8 md:py-10">
                  <div className="flex items-start gap-3 sm:gap-5">
                    <span className="font-display shrink-0 text-3xl font-semibold text-folha/50 sm:text-4xl md:text-5xl">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold sm:text-xl md:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:mt-3 md:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
