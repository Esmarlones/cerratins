"use client";

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { flowNodes, flowSection } from "@/content/flow";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/**
 * Sticky storytelling: o circuito se completa etapa a etapa enquanto o usuário rola.
 * Desktop: sticky + progresso horizontal.
 * Mobile: sticky simplificado em coluna vertical.
 */
export function SignalToAction() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const [activeIndex, setActiveIndex] = useState(
    reduceMotion ? flowNodes.length - 1 : 0,
  );

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduceMotion) return;
    const idx = Math.min(
      flowNodes.length - 1,
      Math.floor(v * flowNodes.length),
    );
    setActiveIndex(idx);
  });

  const circuitProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const active = flowNodes[activeIndex] ?? flowNodes[0];

  return (
    <section
      ref={sectionRef}
      id={flowSection.id}
      aria-labelledby="flow-title"
      className="relative z-10"
      style={{ height: reduceMotion ? "auto" : "280vh" }}
    >
      <div
        className={cn(
          "flex items-center",
          reduceMotion ? "relative py-20 sm:py-28" : "sticky top-0 h-svh",
        )}
      >
        <Container wide className="w-full">
          <div className="read-block max-w-3xl">
            <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-nevoa uppercase">
              {flowSection.eyebrow}
            </p>
            <h2
              id="flow-title"
              className="font-display text-section max-w-3xl font-bold tracking-tight text-balance text-foreground"
            >
              {flowSection.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-nevoa">
              {flowSection.lead}
            </p>
          </div>

          <div className="mt-12 hidden md:block">
            <svg
              aria-hidden
              className="h-16 w-full overflow-visible"
              viewBox="0 0 1000 64"
              fill="none"
            >
              <path
                d="M40 32 H960"
                className="fio-dourado-outline"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {reduceMotion ? (
                <path
                  d="M40 32 H960"
                  className="fio-dourado-stroke"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ) : (
                <motion.path
                  d="M40 32 H960"
                  className="fio-dourado-stroke"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{ pathLength: circuitProgress }}
                />
              )}
              {flowNodes.map((node, i) => {
                const x = 40 + (i / (flowNodes.length - 1)) * 920;
                const on = reduceMotion || i <= activeIndex;
                return (
                  <circle
                    key={node.id}
                    cx={x}
                    cy={32}
                    r={on ? 9 : 6}
                    className="transition-[r,fill] duration-300"
                    style={{
                      fill: on ? "var(--dourado)" : "var(--nevoa)",
                      opacity: on ? 1 : 0.35,
                    }}
                  />
                );
              })}
            </svg>

            <ol className="mt-6 grid grid-cols-5 gap-3">
              {flowNodes.map((node, i) => {
                const on = reduceMotion || i <= activeIndex;
                return (
                  <li
                    key={node.id}
                    className={cn(
                      "read-surface rounded-md px-3 py-4 transition-opacity duration-300",
                      on ? "opacity-100" : "opacity-40",
                      on && "ring-1 ring-dourado/45",
                    )}
                  >
                    <p className="font-mono text-[10px] tracking-[0.16em] text-nevoa uppercase">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="font-display mt-2 text-lg font-semibold text-foreground">
                      {node.label}
                    </p>
                  </li>
                );
              })}
            </ol>

            <motion.p
              key={active.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="read-block mt-8 max-w-2xl text-base leading-relaxed text-foreground"
            >
              <span className="font-medium text-dourado">{active.label}.</span>{" "}
              {active.detail}
            </motion.p>
          </div>

          <ol className="mt-10 space-y-3 md:hidden">
            {flowNodes.map((node, i) => {
              const on = reduceMotion || i <= activeIndex;
              return (
                <li
                  key={node.id}
                  className={cn(
                    "read-surface rounded-md px-4 py-3 transition-opacity duration-300",
                    on ? "opacity-100 ring-1 ring-dourado/40" : "opacity-40",
                  )}
                >
                  <p className="font-display text-lg font-semibold text-foreground">
                    {node.label}
                  </p>
                  {on ? (
                    <p className="mt-1 text-sm leading-relaxed text-nevoa">
                      {node.detail}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </Container>
      </div>
    </section>
  );
}
