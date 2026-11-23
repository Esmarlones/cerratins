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
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute top-[20%] left-[-10%] h-64 w-64 rounded-full bg-[radial-gradient(circle,var(--brand-folha)_0%,transparent_70%)] opacity-35 blur-3xl"
        />
        <Container wide className="relative">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.28em] text-cerrado uppercase">
              {aboutPage.eyebrow}
            </p>
            <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] font-semibold tracking-tight text-balance">
              <span className="bg-gradient-to-r from-folha via-cerrado to-terracota bg-clip-text text-transparent">
                {aboutPage.title}
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              {aboutPage.lead}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container wide>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <Reveal>
              <h2 className="font-display text-section font-semibold tracking-tight">
                {aboutPage.storyTitle}
              </h2>
              <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                {aboutPage.story.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
              <p className="font-display mt-10 text-3xl font-semibold tracking-tight sm:text-4xl">
                <span className="text-folha">
                  {siteConfig.foundingConcept.cerrado}
                </span>
                <span className="mx-2 text-terracota">+</span>
                <span className="text-cerrado">
                  {siteConfig.foundingConcept.tocantins}
                </span>
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-6 rounded-[2rem] border border-border bg-panel/80 p-6 sm:p-8">
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {aboutContent.mission.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {aboutContent.mission.text}
                  </p>
                </div>
                <div className="border-t border-border pt-6">
                  <h3 className="font-display text-lg font-semibold">
                    {aboutContent.vision.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {aboutContent.vision.text}
                  </p>
                </div>
                <ul className="space-y-4 border-t border-border pt-6">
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

      <section className="border-y border-border bg-gradient-to-b from-ceu/70 to-background py-16 sm:py-20">
        <Container wide>
          <Reveal>
            <h2 className="font-display text-section max-w-3xl font-semibold tracking-tight">
              {aboutPage.pillarsTitle}
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {aboutPage.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} as="li" delay={0.06 * index}>
                <p className="font-mono text-[10px] tracking-[0.22em] text-ouro uppercase">
                  0{index + 1}
                </p>
                <h3 className="font-display mt-3 text-xl font-semibold">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pillar.text}
                </p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container wide>
          <Reveal>
            <h2 className="font-display text-section font-semibold tracking-tight">
              Ecossistema sob a mesma engenharia
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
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
                    className="inline-flex rounded-full border border-border bg-white/80 px-4 py-2 text-sm transition-colors hover:border-ouro/50"
                  >
                    {brand.name}
                  </a>
                ) : (
                  <span className="inline-flex rounded-full border border-border bg-white/80 px-4 py-2 text-sm">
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
            <div className="rounded-[2rem] border border-border bg-carvao px-6 py-10 text-areia sm:px-10 sm:py-14">
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                {aboutPage.ctaTitle}
              </h2>
              <p className="mt-4 max-w-xl text-areia/75">{aboutPage.ctaLead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/#contato" variant="accent" size="lg">
                  Fale com a gente
                </Button>
                <Button href="/servicos" variant="outline" size="lg" className="border-areia/30 text-areia hover:bg-areia/10">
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
