"use client";

import { motion, useReducedMotion } from "framer-motion";
import { heroContent } from "@/content/hero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroSystemCanvas } from "@/components/sections/HeroSystemCanvas";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 md:items-center md:pb-28"
    >
      <HeroSystemCanvas />

      <Container wide className="relative z-10">
        <div className="max-w-2xl">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 font-mono text-[11px] tracking-[0.24em] text-cerrado uppercase"
          >
            {heroContent.eyebrow}
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.75rem,9vw,5.75rem)] leading-[0.92] font-semibold tracking-tight"
          >
            <span className="bg-gradient-to-r from-folha via-cerrado to-terracota bg-clip-text text-transparent">
              {heroContent.brand}
            </span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display mt-5 max-w-xl text-[clamp(1.25rem,2.8vw,1.85rem)] leading-snug font-semibold tracking-tight text-balance text-foreground"
          >
            {heroContent.title}
          </motion.p>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground sm:text-base"
          >
            {heroContent.subtitle}
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row"
          >
            <Button
              href={heroContent.primaryCta.href}
              size="lg"
              variant="accent"
              className="w-full sm:w-auto"
            >
              {heroContent.primaryCta.label}
            </Button>
            <Button
              href={heroContent.secondaryCta.href}
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
            >
              {heroContent.secondaryCta.label}
            </Button>
          </motion.div>
        </div>
      </Container>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent"
      />
    </section>
  );
}
