import { testimonials, testimonialsSection } from "@/content/testimonials";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

export function Testimonials() {
  const featured = testimonials[0];
  const others = testimonials.slice(1);

  return (
    <Section
      id={testimonialsSection.id}
      ariaLabelledBy="testimonials-title"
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
            {testimonialsSection.eyebrow}
          </p>
          <h2
            id="testimonials-title"
            className="font-display text-section max-w-3xl font-semibold tracking-tight text-balance"
          >
            {testimonialsSection.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] text-muted-foreground sm:mt-5 sm:text-base">
            {testimonialsSection.lead}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal>
            <figure className="relative overflow-hidden rounded-3xl border border-border bg-panel/70 p-5 sm:rounded-[2rem] sm:p-8 md:p-12">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-20 right-0 h-64 w-64 rounded-full bg-[radial-gradient(circle,var(--brand-terracota)_0%,transparent_70%)] opacity-25 blur-3xl"
              />
              <span className="font-display text-5xl leading-none text-ouro/50 sm:text-6xl">
                “
              </span>
              <blockquote className="font-display mt-2 text-xl leading-snug font-medium tracking-tight text-balance sm:text-3xl md:text-4xl">
                {featured.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-5 sm:mt-10 sm:gap-4 sm:pt-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-ouro to-terracota text-sm font-bold text-carvao sm:h-12 sm:w-12">
                  {featured.author.slice(0, 1)}
                </div>
                <div className="min-w-0">
                  <p className="font-medium">{featured.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {featured.role} · {featured.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          <ul className="flex flex-col gap-4 sm:gap-6">
            {others.map((item, index) => (
              <Reveal key={item.id} as="li" delay={0.08 * (index + 1)}>
                <figure className="h-full rounded-2xl border border-border bg-background/50 p-5 sm:rounded-[1.5rem] sm:p-6">
                  <blockquote className="text-sm leading-relaxed text-foreground/90">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-5 text-sm">
                    <p className="font-medium">{item.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.role} · {item.company}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
