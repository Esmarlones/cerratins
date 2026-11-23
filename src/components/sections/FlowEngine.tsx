"use client";

import { motion, useReducedMotion } from "framer-motion";
import { flowNodes, flowSection } from "@/content/flow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const kindTone = {
  input: "border-folha/40 text-folha",
  process: "border-ouro/45 text-terracota",
  ai: "border-cerrado/40 text-cerrado",
  output: "border-terracota/40 text-terracota",
} as const;

export function FlowEngine() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id={flowSection.id}
      ariaLabelledBy="flow-title"
      fullBleed
      className="section-pad"
    >
      <Container wide>
        <Reveal>
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-cerrado uppercase sm:mb-4 sm:gap-3 sm:text-[11px] sm:tracking-[0.28em]">
            <span
              aria-hidden
              className="h-px w-6 bg-gradient-to-r from-folha via-ouro to-terracota sm:w-8"
            />
            {flowSection.eyebrow}
          </p>
          <h2
            id="flow-title"
            className="font-display text-section max-w-3xl font-semibold tracking-tight text-balance"
          >
            {flowSection.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
            {flowSection.lead}
          </p>
        </Reveal>

        <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-border bg-carvao px-4 py-10 text-areia sm:mt-16 sm:px-8 sm:py-14 md:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,248,238,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,248,238,0.06)_1px,transparent_1px)] [background-size:32px_32px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-[radial-gradient(circle,var(--brand-ouro)_0%,transparent_70%)] opacity-30 blur-3xl"
          />

          <ol className="relative z-10 flex flex-col items-stretch gap-4 md:flex-row md:items-center md:justify-between md:gap-0">
            {flowNodes.map((node, index) => (
              <li
                key={node.id}
                className="relative flex flex-1 flex-col items-center md:min-w-0"
              >
                <Reveal delay={0.08 * index} className="w-full max-w-[11rem]">
                  <div
                    className={cn(
                      "rounded-2xl border bg-carvao/80 px-4 py-5 text-center backdrop-blur-sm",
                      kindTone[node.kind],
                    )}
                  >
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">
                      0{index + 1}
                    </p>
                    <p className="font-display mt-2 text-lg font-semibold tracking-tight text-areia">
                      {node.label}
                    </p>
                  </div>
                </Reveal>

                {index < flowNodes.length - 1 ? (
                  <div
                    aria-hidden
                    className="my-1 flex h-8 w-px items-center justify-center md:absolute md:top-1/2 md:right-[-12%] md:my-0 md:h-px md:w-[24%]"
                  >
                    <motion.span
                      className="block h-full w-full origin-top bg-gradient-to-b from-folha via-ouro to-terracota md:origin-left md:bg-gradient-to-r"
                      initial={reduceMotion ? false : { scaleY: 0, scaleX: 0 }}
                      whileInView={
                        reduceMotion
                          ? undefined
                          : { scaleY: 1, scaleX: 1 }
                      }
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.6,
                        delay: 0.15 * index,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                    {!reduceMotion ? (
                      <motion.span
                        className="absolute h-2 w-2 rounded-full bg-ouro shadow-[0_0_12px_var(--brand-ouro)] md:top-1/2 md:left-0 md:-translate-y-1/2"
                        animate={{
                          top: ["0%", "100%"],
                          left: ["0%", "100%"],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2.2,
                          delay: index * 0.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        style={{ position: "absolute" }}
                      />
                    ) : null}
                  </div>
                ) : null}
              </li>
            ))}
          </ol>

          <p className="relative z-10 mt-10 text-center font-mono text-[11px] tracking-[0.18em] text-areia/55 uppercase">
            Circuito Cerratins · captura → decisão → execução
          </p>
        </div>
      </Container>
    </Section>
  );
}
