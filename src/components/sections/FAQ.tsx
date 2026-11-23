import { faqItems, faqSection } from "@/content/faq";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

export function FAQ() {
  return (
    <Section id={faqSection.id} ariaLabelledBy="faq-title" fullBleed>
      <div className="border-y border-border bg-gradient-to-b from-white to-ceu/50">
        <Container wide className="section-pad">
          <div className="grid gap-8 sm:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-cerrado uppercase sm:mb-4 sm:gap-3 sm:text-[11px] sm:tracking-[0.28em]">
                  <span
                    aria-hidden
                    className="h-px w-6 bg-gradient-to-r from-folha via-ouro to-terracota sm:w-8"
                  />
                  {faqSection.eyebrow}
                </p>
                <h2
                  id="faq-title"
                  className="font-display text-section font-semibold tracking-tight"
                >
                  {faqSection.title}
                </h2>
                <p className="mt-4 text-[15px] text-muted-foreground sm:mt-5 sm:text-base">
                  {faqSection.lead}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <Accordion items={faqItems} />
            </Reveal>
          </div>
        </Container>
      </div>
    </Section>
  );
}
