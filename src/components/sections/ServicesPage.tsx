import Link from "next/link";
import { services, servicesPage } from "@/content/services";
import { processSteps } from "@/content/process";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-verde pt-28 pb-20 text-areia sm:pt-36 sm:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_80%_10%,rgba(61,186,149,0.22),transparent_55%)]"
        />
        <Container wide className="relative">
          <Reveal>
            <p className="text-sm font-medium text-dourado">
              {servicesPage.eyebrow}
            </p>
            <h1 className="font-display mt-5 max-w-4xl text-[clamp(2.5rem,7vw,5rem)] leading-[0.94] font-extrabold tracking-tight text-balance">
              {servicesPage.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-areia/60 sm:text-lg">
              {servicesPage.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {services.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="border border-areia/20 px-3 py-1.5 text-xs text-areia/70 transition-colors hover:border-dourado/50 hover:text-dourado"
                >
                  {service.shortTitle}
                </a>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container wide className="pt-10 sm:pt-14">
          <ul>
            {services.map((service, index) => (
              <Reveal key={service.id} as="li" delay={0.03 * index}>
                <article
                  id={service.id}
                  className="scroll-mt-28 grid gap-8 border-b border-border py-12 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-verde">
                      {String(index + 1).padStart(2, "0")} · {service.shortTitle}
                    </p>
                    <h2 className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                      {service.body}
                    </p>
                    <Button
                      href="/#contato"
                      variant="primary"
                      size="sm"
                      className="mt-8"
                    >
                      Falar sobre isso
                    </Button>
                  </div>

                  <div className="grid gap-8 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                        Entregas
                      </p>
                      <ul className="mt-4 space-y-3">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="border-l-2 border-verde/40 pl-3 text-sm leading-relaxed"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                        Resultado
                      </p>
                      <ul className="mt-4 space-y-3">
                        {service.outcomes.map((item) => (
                          <li
                            key={item}
                            className="border-l-2 border-foreground/15 pl-3 text-sm leading-relaxed"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-border bg-muted/50 section-pad">
        <Container wide>
          <Reveal>
            <h2 className="font-display text-section max-w-3xl font-bold tracking-tight">
              Como conduzimos cada frente
            </h2>
            <p className="mt-5 max-w-2xl text-muted-foreground">
              O mesmo método em software, automação e IA: diagnóstico, arquitetura,
              construção e evolução.
            </p>
          </Reveal>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.id} as="li" delay={0.05 * index}>
                <p className="font-display text-sm font-semibold text-verde">
                  {step.step}
                </p>
                <h3 className="font-display mt-3 text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href="/#contato" variant="primary" size="lg">
              Solicitar diagnóstico
            </Button>
            <Link
              href="/sobre"
              className="text-sm text-verde underline-offset-4 hover:underline"
            >
              Conhecer a Cerratins
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
