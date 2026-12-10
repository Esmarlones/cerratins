import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SiteIntro } from "@/components/experience/SiteIntro";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SiteIntro />
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-dourado focus:px-3 focus:py-2 focus:text-verde"
      >
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo-principal" className="flex-1">
        {children}
      </main>
      <Footer />
    </ThemeProvider>
  );
}
