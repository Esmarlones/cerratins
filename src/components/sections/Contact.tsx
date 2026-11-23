import { contactContent } from "@/content/contact";
import { siteConfig } from "@/content/site";
import { ContactForm } from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { getWhatsAppUrl } from "@/lib/utils";

export function Contact() {
  const whatsappUrl = getWhatsAppUrl(
    siteConfig.whatsapp.number,
    siteConfig.whatsapp.defaultMessage,
  );

  return (
    <Section id={contactContent.id} ariaLabelledBy="contact-title" fullBleed>
      <Container wide className="section-pad">
        <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-soft sm:rounded-[2rem] lg:grid lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden bg-gradient-to-br from-folha via-cerrado to-terracota px-5 py-10 text-areia sm:px-8 sm:py-12 md:px-10 md:py-16">
              <div
                aria-hidden
                className="sun-orb absolute -top-16 -right-10 h-48 w-48 opacity-60 blur-2xl sm:h-64 sm:w-64 sm:opacity-70"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:32px_32px]"
              />

              <div className="relative">
                <p className="font-mono text-[10px] tracking-[0.22em] text-sol uppercase sm:text-[11px] sm:tracking-[0.28em]">
                  {contactContent.eyebrow}
                </p>
                <h2
                  id="contact-title"
                  className="font-display mt-3 text-[1.75rem] leading-tight font-semibold tracking-tight sm:mt-4 sm:text-4xl md:text-5xl"
                >
                  {contactContent.title}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-areia/90 sm:mt-5 sm:text-base">
                  {contactContent.lead}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
                  <Button
                    href={whatsappUrl}
                    external
                    variant="primary"
                    size="lg"
                    className="w-full bg-white text-cerrado shadow-glow hover:bg-areia sm:w-auto"
                  >
                    {contactContent.channels.whatsappLabel}
                  </Button>
                  <Button
                    href={`mailto:${siteConfig.email}`}
                    external
                    variant="outline"
                    size="lg"
                    className="w-full border-white/40 text-areia hover:border-white hover:bg-white/10 sm:w-auto"
                  >
                    {contactContent.channels.emailLabel}
                  </Button>
                </div>

                <p className="mt-6 break-all text-sm text-areia/85 sm:mt-8">
                  {siteConfig.email}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-areia/40 px-4 py-8 sm:px-8 sm:py-10 md:px-10 md:py-14">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
