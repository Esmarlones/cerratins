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
        <div className="read-surface overflow-hidden rounded-md lg:grid lg:grid-cols-2">
          <Reveal variant="emerge">
            <div className="relative px-6 py-12 text-foreground sm:px-10 sm:py-14 md:px-12 md:py-16">
              <p className="font-mono text-[11px] tracking-[0.2em] text-nevoa uppercase">
                {contactContent.eyebrow}
              </p>
              <h2
                id="contact-title"
                className="font-display mt-4 text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.05] font-bold tracking-tight"
              >
                {contactContent.title}
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-nevoa">
                {contactContent.lead}
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={whatsappUrl}
                  external
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {contactContent.channels.whatsappLabel}
                </Button>
                <Button
                  href={`mailto:${siteConfig.email}`}
                  external
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {contactContent.channels.emailLabel}
                </Button>
              </div>

              <p className="mt-8 break-all text-sm text-nevoa">
                {siteConfig.email}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} variant="glow">
            <div className="border-t border-border px-5 py-10 sm:px-8 sm:py-12 md:border-t-0 md:border-l md:px-10 md:py-14">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
