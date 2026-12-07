import { differentials } from "@/content/differentials";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

export function Differentials() {
  return (
    <Section id="diferenciais" ariaLabelledBy="differentials-title" fullBleed>
      <Container wide className="section-pad">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal variant="emerge">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Diferenciais"
                title="Por que a Cerratins"
                lead="Inovação aplicada, engenharia séria e parceria depois do go-live — com raiz no Cerrado."
                titleId="differentials-title"
                large
              />
            </div>
          </Reveal>

          <ul className="space-y-3">
            {differentials.map((item, index) => (
              <Reveal key={item.id} as="li" delay={0.05 * index} variant="glow">
                <article className="read-surface rounded-md px-5 py-7 md:px-6 md:py-8">
                  <div className="flex gap-5 sm:gap-8">
                    <span className="font-display shrink-0 text-2xl font-bold text-dourado/50 sm:text-3xl">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-nevoa sm:text-base">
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
