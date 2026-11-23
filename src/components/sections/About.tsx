import { aboutContent } from "@/content/about";
import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

export function About() {
  return (
    <Section id={aboutContent.id} ariaLabelledBy="about-title" fullBleed className="section-pad">
      <Container wide>
        <div className="grid items-start gap-8 sm:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-cerrado uppercase sm:mb-4 sm:gap-3 sm:text-[11px] sm:tracking-[0.28em]">
              <span
                aria-hidden
                className="h-px w-6 bg-gradient-to-r from-folha via-ouro to-terracota sm:w-8"
              />
              {aboutContent.eyebrow}
            </p>
            <h2
              id="about-title"
              className="font-display text-section font-semibold tracking-tight text-balance"
            >
              {aboutContent.title}
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              {aboutContent.lead}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-panel/60 p-5 sm:rounded-[2rem] sm:p-8 md:p-10">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full bg-[radial-gradient(circle,var(--brand-ouro)_0%,transparent_70%)] opacity-40 blur-2xl"
              />
              <p className="font-display text-[2rem] leading-[1.05] font-semibold tracking-tight sm:text-5xl md:text-6xl">
                <span className="text-folha">{siteConfig.foundingConcept.cerrado}</span>
                <span className="mx-2 text-terracota sm:mx-3">+</span>
                <span className="block text-cerrado sm:inline">
                  {siteConfig.foundingConcept.tocantins}
                </span>
              </p>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-base">
                {siteConfig.foundingConcept.meaning}
              </p>

              <div className="mt-8 space-y-6 border-t border-border pt-6 sm:mt-10 sm:space-y-8 sm:pt-8">
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {aboutContent.mission.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {aboutContent.mission.text}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {aboutContent.vision.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {aboutContent.vision.text}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:mt-16 sm:grid-cols-3 sm:rounded-[1.75rem]">
          {aboutContent.values.map((value, index) => (
            <Reveal key={value.title} as="li" delay={0.06 * index}>
              <article className="h-full bg-background px-5 py-6 sm:px-8 sm:py-8">
                <p className="font-mono text-xs text-ouro">0{index + 1}</p>
                <h3 className="font-display mt-3 text-lg font-semibold sm:text-xl">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:mt-3">
                  {value.text}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
