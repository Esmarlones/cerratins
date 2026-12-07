import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type ComingSoonProps = {
  title: string;
  description: string;
};

export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-verde pt-28 pb-20 text-areia">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_70%_30%,rgba(61,186,149,0.2),transparent_55%)]"
      />
      <Container className="relative max-w-2xl text-center">
        <p className="text-sm font-medium text-dourado">Em breve</p>
        <h1 className="font-display mt-5 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-areia/60 sm:text-lg">
          {description}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/#contato" variant="primary">
            Fale com a gente
          </Button>
          <Button
            href="/"
            variant="secondary"
            className="border-areia/25 text-areia hover:border-areia/50 hover:bg-areia/5"
          >
            Voltar ao início
          </Button>
        </div>
        <p className="mt-10 text-sm text-areia/45">
          Explore a{" "}
          <Link href="/#servicos" className="text-dourado underline-offset-4 hover:underline">
            home institucional
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
