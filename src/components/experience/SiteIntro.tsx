"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  dispatchIntroDone,
  dispatchIntroStart,
  markIntroSeen,
  shouldPlayIntro,
} from "@/lib/siteIntro";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
};

const SUN = "#C8932B";
const SUN_SOFT = "rgba(200,147,43,0.55)";
const CREAM = "#F6F1E7";

export function SiteIntro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLParagraphElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<"boot" | "play" | "done">("boot");
  const finishRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!shouldPlayIntro()) {
      setPhase("done");
      return;
    }
    setPhase("play");
  }, []);

  useEffect(() => {
    if (phase !== "play") return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    dispatchIntroStart();
    document.documentElement.classList.add("intro-active");

    let cancelled = false;
    let raf = 0;
    let tl: gsap.core.Timeline | null = null;
    const particles: Particle[] = [];

    const finish = () => {
      if (cancelled) return;
      cancelled = true;
      markIntroSeen();
      tl?.kill();
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("intro-active");
      dispatchIntroDone();
      setPhase("done");
    };
    finishRef.current = finish;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnBurst = (count: number) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
        const speed = 1.2 + Math.random() * 4.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          r: 1.2 + Math.random() * 2.8,
          life: 0,
          maxLife: 48 + Math.random() * 42,
          color: Math.random() > 0.35 ? SUN : CREAM,
        });
      }
    };

    const draw = () => {
      if (!ctx || !canvas || cancelled) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.012;
        p.vx *= 0.992;

        const t = p.life / p.maxLife;
        if (t >= 1) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = (1 - t) * 0.85;
        ctx.beginPath();
        ctx.fillStyle =
          p.color === SUN
            ? `rgba(200,147,43,${alpha})`
            : `rgba(246,241,231,${alpha * 0.75})`;
        ctx.arc(p.x, p.y, p.r * (1 - t * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);

    if (reduceMotion) {
      gsap.set([sunRef.current, markRef.current, welcomeRef.current], {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: "none",
      });
      gsap.set(skipRef.current, { opacity: 0 });
      const timer = window.setTimeout(finish, 700);
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
        window.removeEventListener("resize", resize);
        document.documentElement.classList.remove("intro-active");
      };
    }

    gsap.set(sunRef.current, { scale: 0.15, opacity: 0 });
    gsap.set(markRef.current, { opacity: 0, y: 28, filter: "blur(10px)" });
    gsap.set(welcomeRef.current, { opacity: 0, y: 18 });
    gsap.set(skipRef.current, { opacity: 0 });

    raf = requestAnimationFrame(draw);

    tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: finish,
    });

    tl.to(skipRef.current, { opacity: 1, duration: 0.4 }, 0.15)
      .to(
        sunRef.current,
        { scale: 1, opacity: 1, duration: 0.95, ease: "power2.out" },
        0.1,
      )
      .add(() => spawnBurst(42), 0.35)
      .add(() => spawnBurst(28), 0.55)
      .to(
        sunRef.current,
        {
          scale: 1.35,
          opacity: 0.55,
          duration: 0.85,
          ease: "power2.inOut",
        },
        0.85,
      )
      .to(
        markRef.current,
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
        },
        1.05,
      )
      .to(welcomeRef.current, { opacity: 1, y: 0, duration: 0.65 }, 1.55)
      .to({}, { duration: 0.55 })
      .to(
        rootRef.current,
        {
          opacity: 0,
          scale: 1.04,
          duration: 0.75,
          ease: "power2.inOut",
        },
        "+=0.15",
      );

    return () => {
      cancelled = true;
      tl?.kill();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.documentElement.classList.remove("intro-active");
    };
  }, [phase]);

  if (phase !== "play") return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#0F241C]"
      role="dialog"
      aria-modal="true"
      aria-label="Abertura Cerratins"
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,147,43,0.18)_0%,transparent_55%)]"
      />

      <div
        ref={sunRef}
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[min(58vw,22rem)] w-[min(58vw,22rem)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, ${SUN} 0%, ${SUN_SOFT} 38%, transparent 70%)`,
          boxShadow: `0 0 80px ${SUN_SOFT}`,
        }}
      />

      <div className="relative z-10 flex max-w-[min(92vw,36rem)] flex-col items-center px-6 text-center">
        <div ref={markRef} className="w-full">
          <Image
            src="/brand/wordmark-cream.svg"
            alt="cerratins"
            width={720}
            height={132}
            priority
            unoptimized
            className="mx-auto h-auto w-full max-w-[28rem] sm:max-w-[34rem]"
          />
        </div>
        <p
          ref={welcomeRef}
          className="mt-6 font-display text-lg tracking-tight text-[#F6F1E7]/90 sm:text-xl"
        >
          Seja bem-vindo
        </p>
      </div>

      <button
        ref={skipRef}
        type="button"
        onClick={() => finishRef.current?.()}
        className="absolute right-5 bottom-5 z-20 rounded-md px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-[#F6F1E7]/55 uppercase transition-colors hover:text-[#F6F1E7] sm:right-8 sm:bottom-8"
      >
        Pular
      </button>
    </div>
  );
}
