"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import { INTRO_DONE_EVENT, INTRO_START_EVENT } from "@/lib/siteIntro";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const stop = () => lenis.stop();
    const start = () => lenis.start();

    if (document.documentElement.classList.contains("intro-active")) {
      stop();
    }

    window.addEventListener(INTRO_START_EVENT, stop);
    window.addEventListener(INTRO_DONE_EVENT, start);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(INTRO_START_EVENT, stop);
      window.removeEventListener(INTRO_DONE_EVENT, start);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return children;
}
