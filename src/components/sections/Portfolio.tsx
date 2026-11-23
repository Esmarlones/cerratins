import { portfolioItems, portfolioSection } from "@/content/portfolio";
import { PortfolioIcon } from "@/components/sections/PortfolioIcon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

const iconTone = [
  "bg-folha/10 text-folha",
  "bg-ouro/15 text-terracota",
  "bg-cerrado/10 text-cerrado",
];

export function Portfolio() {
  return (
    <Section id={portfolioSection.id} ariaLabelledBy="portfolio-title" fullBleed>
      <div className="bg-ceu/80">
        <Container wide className="section-pad">
          <Reveal>
            <div className="mb-10 max-w-3xl sm:mb-14">
              <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-cerrado uppercase sm:mb-4 sm:gap-3 sm:text-[11px] sm:tracking-[0.28em]">
                <span
                  aria-hidden
                  className="h-px w-6 bg-gradient-to-r from-folha to-ouro sm:w-8"
                />
                {portfolioSection.eyebrow}
              </p>
              <h2
                id="portfolio-title"
                className="font-display text-section font-semibold tracking-tight text-balance"
              >
                {portfolioSection.title}
              </h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg">
                {portfolioSection.lead}
              </p>
            </div>
          </Reveal>

          <ul className="space-y-4 sm:space-y-5">
            {portfolioItems.map((item, index) => (
              <Reveal key={item.id} as="li" delay={0.06 * index}>
                <article className="group relative grid overflow-hidden rounded-3xl border border-border bg-white shadow-soft sm:rounded-[1.75rem] md:grid-cols-[1.1fr_1fr]">
                  <div
                    className={`relative flex min-h-[160px] flex-col items-center justify-center gap-4 ${iconTone[index % iconTone.length]} sm:min-h-[220px] sm:gap-5 md:min-h-[280px]`}
                    aria-hidden
                  >
                    <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(20,53,47,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(20,53,47,0.06)_1px,transparent_1px)] [background-size:28px_28px]" />
                    <PortfolioIcon
                      name={item.icon}
                      className="relative h-16 w-16 transition-transform duration-500 group-hover:scale-110 sm:h-20 sm:w-20 md:h-24 md:w-24"
                    />
                    <span className="relative rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-carvao shadow-soft">
                      {item.category}
                    </span>
                  </div>
                  <div className="flex flex-col justify-center p-5 sm:p-7 md:p-10">
                    <p className="font-mono text-[11px] tracking-[0.22em] text-terracota uppercase">
                      Case 0{index + 1}
                    </p>
                    <h3 className="font-display mt-2 text-xl font-semibold tracking-tight sm:mt-3 sm:text-2xl md:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4 md:text-base">
                      {item.description}
                    </p>
                    {item.status === "placeholder" ? (
                      <p className="mt-5 font-mono text-[11px] tracking-wide text-cerrado uppercase sm:mt-6">
                        Em documentação
                      </p>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </div>
    </Section>
  );
}
