"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { capabilities, capabilitySection } from "@/content/capabilities";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function CapabilityLab() {
  const [activeId, setActiveId] = useState(capabilities[0]?.id ?? "");
  const active = capabilities.find((item) => item.id === activeId) ?? capabilities[0];
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id={capabilitySection.id}
      ariaLabelledBy="lab-title"
      fullBleed
    >
      <div className="border-y border-border bg-gradient-to-b from-ceu/80 via-background to-areia/30">
        <Container wide className="section-pad">
          <Reveal>
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-cerrado uppercase sm:mb-4 sm:gap-3 sm:text-[11px] sm:tracking-[0.28em]">
              <span
                aria-hidden
                className="h-px w-6 bg-gradient-to-r from-folha via-ouro to-terracota sm:w-8"
              />
              {capabilitySection.eyebrow}
            </p>
            <h2
              id="lab-title"
              className="font-display text-section max-w-3xl font-semibold tracking-tight text-balance"
            >
              {capabilitySection.title}
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
              {capabilitySection.lead}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <Reveal>
              <ul className="flex flex-col gap-2" role="listbox" aria-label="Cenários">
                {capabilities.map((item) => {
                  const selected = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => setActiveId(item.id)}
                        className={cn(
                          "w-full rounded-2xl border px-4 py-4 text-left transition-colors sm:px-5 sm:py-5",
                          selected
                            ? "border-ouro/50 bg-white shadow-glow"
                            : "border-border bg-white/50 hover:border-folha/40 hover:bg-white/80",
                        )}
                      >
                        <span className="font-mono text-[10px] tracking-[0.2em] text-terracota uppercase">
                          {item.label}
                        </span>
                        <span className="mt-2 block text-sm font-medium leading-snug sm:text-[15px]">
                          {item.prompt}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="relative min-h-[280px] overflow-hidden rounded-[1.75rem] border border-border bg-panel/90 p-5 sm:min-h-[320px] sm:p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,var(--brand-folha)_0%,transparent_70%)] opacity-25 blur-3xl"
                />
                <p className="font-mono text-[10px] tracking-[0.22em] text-cerrado uppercase">
                  Resposta Cerratins
                </p>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 12 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-5"
                  >
                    <p className="font-display text-xl leading-snug font-semibold tracking-tight sm:text-2xl">
                      {active.prompt}
                    </p>
                    <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                      {active.response}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {active.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-border bg-ceu/60 px-3 py-1 font-mono text-[10px] tracking-wide text-cerrado uppercase"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </Container>
      </div>
    </Section>
  );
}
