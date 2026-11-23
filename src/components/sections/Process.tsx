import { processSteps } from "@/content/process";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

export function Process() {
  return (
    <Section
      id="como-trabalhamos"
      ariaLabelledBy="process-title"
      fullBleed
      className="section-pad"
    >
      <Container wide>
        <Reveal>
          <SectionHeading
            eyebrow="05 · Método"
            title="Do diagnóstico ao go-live"
            lead="Quatro etapas com entregas visíveis — a mesma disciplina em software, automação e IA."
            titleId="process-title"
            large
          />
        </Reveal>

        <ol className="relative mx-auto max-w-3xl">
          <div
            aria-hidden
            className="absolute top-3 bottom-3 left-[13px] w-px bg-gradient-to-b from-ouro via-terracota to-transparent sm:left-[19px]"
          />

          {processSteps.map((step, index) => (
            <Reveal
              key={step.id}
              as="li"
              delay={0.07 * index}
              className="relative pb-10 last:pb-0 sm:pb-12"
            >
              <div className="grid grid-cols-[32px_1fr] gap-4 sm:grid-cols-[48px_1fr] sm:gap-8">
                <div className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border border-ouro/50 bg-background text-[10px] font-semibold text-ouro shadow-glow sm:h-10 sm:w-10 sm:text-sm">
                  {step.step}
                </div>
                <div className="min-w-0 pt-0.5">
                  <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:mt-3 sm:text-base">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
