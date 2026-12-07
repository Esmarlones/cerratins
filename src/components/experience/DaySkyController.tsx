"use client";

import { useEffect } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import {
  applyHeaderTokens,
  applyPhaseToElement,
  dayPhases,
  mixSky,
  progressToPhase,
  progressToUiPhase,
} from "@/lib/dayPhases";

/**
 * Céu interpola; tokens de texto/painel fazem snap por fase (CSS ~300ms).
 */
export function DaySkyController({
  targetRef,
}: {
  targetRef: React.RefObject<HTMLElement | null>;
}) {
  const { scrollYProgress } = useScroll();

  const apply = (progress: number) => {
    const { from, to, t } = progressToPhase(progress);
    const sky = mixSky(from, to, from === to ? 1 : t);
    const uiPhase = progressToUiPhase(progress);
    const ui = dayPhases[uiPhase];
    const root = document.documentElement;
    applyHeaderTokens(root);
    applyPhaseToElement(root, sky, ui, uiPhase, progress);
    if (targetRef.current) {
      applyPhaseToElement(targetRef.current, sky, ui, uiPhase, progress);
    }
  };

  useEffect(() => {
    applyHeaderTokens(document.documentElement);
    apply(scrollYProgress.get());
    return () => {
      rootReset();
    };
  }, [scrollYProgress, targetRef]);

  useMotionValueEvent(scrollYProgress, "change", apply);

  return null;
}

function rootReset() {
  const el = document.documentElement;
  [
    "--sky-top",
    "--sky-bottom",
    "--layer-far",
    "--layer-mid",
    "--layer-near",
    "--grass",
    "--journey-progress",
    "--night-opacity",
    "--on-dourado",
  ].forEach((k) => el.style.removeProperty(k));
  delete el.dataset.uiPhase;
  delete el.dataset.uiScheme;
}
