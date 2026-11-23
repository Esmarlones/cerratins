"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { impactMetrics, impactSection } from "@/content/impact";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

function AnimatedValue({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 80, damping: 22 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(String(value));
      return;
    }
    if (inView) motionValue.set(value);
  }, [inView, motionValue, reduceMotion, value]);

  useEffect(() => {
    const unsub = spring.on("change", (latest) => {
      setDisplay(String(Math.round(latest)));
    });
    return unsub;
  }, [spring]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function Impact() {
  return (
    <Section
      id={impactSection.id}
      ariaLabelledBy="impact-title"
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
            {impactSection.eyebrow}
          </p>
          <h2
            id="impact-title"
            className="font-display text-section max-w-3xl font-semibold tracking-tight text-balance"
          >
            {impactSection.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
            {impactSection.lead}
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {impactMetrics.map((metric, index) => (
            <Reveal key={metric.id} as="li" delay={0.06 * index}>
              <motion.div
                className="relative border-t border-ouro/40 pt-5"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.25 }}
              >
                <p className="font-display text-4xl font-semibold tracking-tight text-cerrado sm:text-5xl">
                  <AnimatedValue value={metric.value} suffix={metric.suffix} />
                </p>
                <p className="mt-3 font-medium">{metric.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {metric.detail}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
