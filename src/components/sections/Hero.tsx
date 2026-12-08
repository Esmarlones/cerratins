"use client";

import { motion, useReducedMotion } from "framer-motion";
import { heroContent } from "@/content/hero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Hero sem cartão — tipografia solta sobre o céu, folga das árvores/serra.
 */
export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-start overflow-hidden pt-28 pb-[38vh] sm:items-center sm:pt-32 sm:pb-[36vh] lg:pb-[32vh]"
    >
      <Container wide className="relative z-10">
        <div className="hero-copy max-w-3xl">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35, ease }}
            className="mb-6 font-mono text-[11px] tracking-[0.22em] text-[#3d4f44] uppercase"
          >
            {heroContent.eyebrow}
          </motion.p>

          <h1
            id="hero-title"
            className="font-display text-display font-extrabold text-[#12372a]"
          >
            <span className="inline-block overflow-hidden pt-[0.12em] pr-[0.08em] pb-[0.14em] -mt-[0.12em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduceMotion ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.05, delay: 0.55, ease }}
              >
                {heroContent.brand}
              </motion.span>
            </span>
          </h1>

          <div className="mt-6 max-w-xl overflow-hidden">
            <motion.p
              initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.85, ease }}
              className="font-display text-[clamp(1.4rem,3vw,2.15rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-balance text-[#12372a]"
            >
              {heroContent.title}
            </motion.p>
          </div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05, ease }}
            className="mt-5 max-w-md text-base leading-relaxed text-[#3d4f44] sm:text-lg"
          >
            {heroContent.subtitle}
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.2, ease }}
            className="mt-10"
          >
            <Button
              href={heroContent.primaryCta.href}
              size="lg"
              variant="primary"
              className="w-full sm:w-auto"
            >
              {heroContent.primaryCta.label}
            </Button>
          </motion.div>
        </div>
      </Container>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 1.45, ease }}
        className="pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,8vh)] z-10 flex justify-center"
      >
        <a
          href="#servicos"
          className="scroll-hint pointer-events-auto inline-flex flex-col items-center gap-2 rounded-md px-4 py-2.5"
          aria-label={heroContent.scrollHint}
        >
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#f6f1e7] uppercase">
            {heroContent.scrollHint}
          </span>
          <span
            aria-hidden
            className={`text-[#f6f1e7] ${reduceMotion ? "" : "scroll-hint-bounce"}`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 6.5 8 11.5 13 6.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>
      </motion.div>
    </section>
  );
}
