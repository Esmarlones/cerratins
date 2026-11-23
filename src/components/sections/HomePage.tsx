import { Brands } from "@/components/sections/Brands";
import { CapabilityLab } from "@/components/sections/CapabilityLab";
import { Contact } from "@/components/sections/Contact";
import { Differentials } from "@/components/sections/Differentials";
import { FAQ } from "@/components/sections/FAQ";
import { FlowEngine } from "@/components/sections/FlowEngine";
import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";

/**
 * Home profissional com inovações em ordem narrativa:
 * Hero → prova (impacto) → oferta → fluxo visual → lab → método →
 * diferenciais → marcas → confiança → FAQ → contato
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <Impact />
      <Services />
      <FlowEngine />
      <CapabilityLab />
      <Process />
      <Differentials />
      <Brands />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
