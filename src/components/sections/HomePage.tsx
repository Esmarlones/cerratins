import { Brands } from "@/components/sections/Brands";
import { Contact } from "@/components/sections/Contact";
import { Differentials } from "@/components/sections/Differentials";
import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { SignalToAction } from "@/components/sections/SignalToAction";
import { CerradoJourney } from "@/components/experience/CerradoJourney";

/**
 * Jornada contínua: Um dia no Cerrado
 * Hero → serviços → fluxo sticky → prova → método → diferenciais → marcas → contato
 */
export function HomePage() {
  return (
    <CerradoJourney>
      <Hero />
      <Services />
      <SignalToAction />
      <Impact />
      <Process />
      <Differentials />
      <Brands />
      <Contact />
    </CerradoJourney>
  );
}
