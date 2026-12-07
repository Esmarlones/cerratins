"use client";

import { useRef } from "react";
import { CerradoLayers } from "@/components/experience/CerradoLayers";
import { DaySkyController } from "@/components/experience/DaySkyController";
import { GoldenThread } from "@/components/experience/GoldenThread";
import { SmoothScroll } from "@/components/experience/SmoothScroll";

/**
 * Casca da jornada "Um dia no Cerrado":
 * cenário fixo + céu/paleta + fio dourado + Lenis.
 */
export function CerradoJourney({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  return (
    <SmoothScroll>
      <div
        ref={rootRef}
        className="cerrado-journey relative isolate min-h-screen text-foreground"
        data-journey="um-dia-no-cerrado"
      >
        <CerradoLayers />
        <DaySkyController targetRef={rootRef} />
        <GoldenThread rootRef={rootRef} />
        <div className="relative z-10">{children}</div>
      </div>
    </SmoothScroll>
  );
}
