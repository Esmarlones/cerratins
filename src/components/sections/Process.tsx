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
        <Reveal variant="emerge">
          <SectionHeading
            eyebrow="Método"
            title="Do diagnóstico ao go-live"
            lead="Quatro etapas com entregas visíveis — a mesma disciplina em software, automação e IA."
            titleId="process-title"
            large
          />
        </Reveal>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {processSteps.map((step, index) => (
            <Reveal key={step.id} as="li" delay={0.06 * index} variant="glow">
              <article className="read-surface h-full rounded-md px-5 py-6">
                <p className="font-display text-sm font-semibold text-dourado">
                  {step.step}
                </p>
                <h3 className="font-display mt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-nevoa sm:text-[15px]">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
