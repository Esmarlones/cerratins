import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type ComingSoonProps = {
  title: string;
  description: string;
};

export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-28 pb-20">
      <div
        aria-hidden
        className="sun-orb pointer-events-none absolute top-20 right-[-10%] h-80 w-80 opacity-50 blur-3xl"
      />
      <Container className="relative max-w-2xl text-center">
        <p className="font-mono text-[11px] tracking-[0.28em] text-ouro uppercase">
          Em breve
        </p>
        <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/#contato" variant="accent">
            Fale com a gente
          </Button>
          <Button href="/" variant="outline">
            Voltar ao início
          </Button>
        </div>
        <p className="mt-10 text-sm text-muted-foreground">
          Explore a{" "}
          <Link href="/#servicos" className="text-ouro underline-offset-4 hover:underline">
            home institucional
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
