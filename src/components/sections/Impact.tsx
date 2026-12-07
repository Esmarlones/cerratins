"use client";

import { useEffect, useRef, useState } from "react";
import {
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { impactMetrics, impactSection } from "@/content/impact";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
    <Section id={impactSection.id} ariaLabelledBy="impact-title" fullBleed>
      <Container wide className="section-pad">
        <Reveal variant="emerge">
          <SectionHeading
            eyebrow={impactSection.eyebrow}
            title={impactSection.title}
            lead={impactSection.lead}
            titleId="impact-title"
            large
          />
        </Reveal>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {impactMetrics.map((metric, index) => (
            <Reveal key={metric.id} as="li" delay={0.05 * index} variant="glow">
              <div className="read-surface h-full rounded-md px-5 py-6">
                <p className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
                  <AnimatedValue value={metric.value} suffix={metric.suffix} />
                </p>
                <p className="mt-4 font-medium text-foreground">{metric.label}</p>
                <p className="mt-1 text-sm text-nevoa">{metric.detail}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
