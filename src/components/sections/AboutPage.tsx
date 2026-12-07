import { aboutContent } from "@/content/about";
import { aboutPage } from "@/content/aboutPage";
import { brands } from "@/content/brands";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-verde pt-28 pb-20 text-areia sm:pt-36 sm:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_70%_20%,rgba(61,186,149,0.25),transparent_60%)]"
        />
        <Container wide className="relative">
          <Reveal>
            <p className="text-sm font-medium text-dourado">{aboutPage.eyebrow}</p>
            <h1 className="font-display mt-5 max-w-4xl text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.92] font-extrabold tracking-tight text-balance">
              {aboutPage.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-areia/60 sm:text-lg">
              {aboutPage.lead}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-pad">
        <Container wide>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <Reveal>
              <h2 className="font-display text-section font-bold tracking-tight">
                {aboutPage.storyTitle}
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
                {aboutPage.story.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
              <p className="font-display mt-12 text-3xl font-bold tracking-tight sm:text-4xl">
                <span className="text-verde">
                  {siteConfig.foundingConcept.cerrado}
                </span>
                <span className="mx-3 text-foreground/25">+</span>
                <span>{siteConfig.foundingConcept.tocantins}</span>
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-8 border border-border bg-panel p-6 sm:p-8">
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {aboutContent.mission.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {aboutContent.mission.text}
                  </p>
                </div>
                <div className="border-t border-border pt-8">
                  <h3 className="font-display text-lg font-semibold">
                    {aboutContent.vision.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {aboutContent.vision.text}
                  </p>
                </div>
                <ul className="space-y-5 border-t border-border pt-8">
                  {aboutContent.values.map((value) => (
                    <li key={value.title}>
                      <p className="font-medium">{value.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {value.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-muted/60 section-pad">
        <Container wide>
          <Reveal>
            <h2 className="font-display text-section max-w-3xl font-bold tracking-tight">
              {aboutPage.pillarsTitle}
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-10 sm:grid-cols-3">
            {aboutPage.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} as="li" delay={0.05 * index}>
                <p className="font-display text-sm font-semibold text-verde">
                  0{index + 1}
                </p>
                <h3 className="font-display mt-4 text-xl font-semibold">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {pillar.text}
                </p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <h2 className="font-display text-section font-bold tracking-tight">
              Ecossistema sob a mesma engenharia
            </h2>
            <p className="mt-5 max-w-2xl text-muted-foreground">
              Marcas e produtos que nascem na Cerratins — prova de que construímos além do
              projeto pontual.
            </p>
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-3">
            {brands.map((brand) => (
              <li key={brand.id}>
                {brand.href ? (
                  <a
                    href={brand.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex border border-border bg-panel px-4 py-2 text-sm transition-colors hover:border-verde/40"
                  >
                    {brand.name}
                  </a>
                ) : (
                  <span className="inline-flex border border-border bg-panel px-4 py-2 text-sm">
                    {brand.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pb-24">
        <Container wide>
          <Reveal>
            <div className="bg-verde px-6 py-12 text-areia sm:px-10 sm:py-16">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {aboutPage.ctaTitle}
              </h2>
              <p className="mt-4 max-w-xl text-areia/60">{aboutPage.ctaLead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/#contato" variant="primary" size="lg">
                  Fale com a gente
                </Button>
                <Button
                  href="/servicos"
                  variant="secondary"
                  size="lg"
                  className="border-areia/25 text-areia hover:border-areia/50 hover:bg-areia/5"
                >
                  Ver serviços
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
