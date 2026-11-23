import Link from "next/link";
import { services, servicesPage } from "@/content/services";
import { processSteps } from "@/content/process";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/sections/ServiceIcon";

export function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div
          aria-hidden
          className="sun-orb pointer-events-none absolute top-10 right-[-12%] h-72 w-72 opacity-60 blur-3xl"
        />
        <Container wide className="relative">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.28em] text-cerrado uppercase">
              {servicesPage.eyebrow}
            </p>
            <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98] font-semibold tracking-tight text-balance">
              {servicesPage.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              {servicesPage.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {services.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="rounded-full border border-border bg-white/70 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-ouro/50 hover:text-foreground"
                >
                  {service.shortTitle}
                </a>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container wide>
          <ul className="space-y-8 sm:space-y-12">
            {services.map((service, index) => (
              <Reveal key={service.id} as="li" delay={0.04 * index}>
                <article
                  id={service.id}
                  className="scroll-mt-28 grid gap-6 overflow-hidden rounded-[1.75rem] border border-border bg-panel/70 p-5 sm:gap-8 sm:rounded-[2rem] sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:p-10"
                >
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-folha/30 bg-white text-folha shadow-glow">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <p className="mt-5 font-mono text-[11px] tracking-[0.22em] text-terracota uppercase">
                      0{index + 1} · {service.shortTitle}
                    </p>
                    <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {service.body}
                    </p>
                    <Button
                      href="/#contato"
                      variant="accent"
                      size="sm"
                      className="mt-6"
                    >
                      Falar sobre isso
                    </Button>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] text-cerrado uppercase">
                        Entregas
                      </p>
                      <ul className="mt-3 space-y-2">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="text-sm leading-relaxed text-foreground/90"
                          >
                            <span className="mr-2 text-terracota">▸</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] text-cerrado uppercase">
                        Resultado
                      </p>
                      <ul className="mt-3 space-y-2">
                        {service.outcomes.map((item) => (
                          <li
                            key={item}
                            className="text-sm leading-relaxed text-foreground/90"
                          >
                            <span className="mr-2 text-folha">●</span>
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

      <section className="border-y border-border bg-ceu/60 py-16 sm:py-20">
        <Container wide>
          <Reveal>
            <h2 className="font-display text-section max-w-3xl font-semibold tracking-tight">
              Como conduzimos cada frente
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              O mesmo método em software, automação e IA: diagnóstico, arquitetura,
              construção e evolução.
            </p>
          </Reveal>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.id} as="li" delay={0.05 * index}>
                <p className="font-mono text-xs text-ouro">{step.step}</p>
                <h3 className="font-display mt-2 text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-12">
            <Button href="/#contato" variant="accent" size="lg">
              Solicitar diagnóstico
            </Button>
            <Link
              href="/sobre"
              className="ml-0 mt-4 inline-block text-sm text-cerrado underline-offset-4 hover:underline sm:ml-6 sm:mt-0"
            >
              Conhecer a Cerratins
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
