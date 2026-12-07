"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useMemo } from "react";

type Star = { x: number; y: number; r: number; o: number };
type Firefly = {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
};

function buildStars(count: number): Star[] {
  const out: Star[] = [];
  let seed = 7919;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < count; i++) {
    out.push({
      x: next() * 100,
      y: next() * 52,
      r: 0.6 + next() * 1.5,
      o: 0.35 + next() * 0.55,
    });
  }
  return out;
}

function buildFireflies(count: number): Firefly[] {
  const out: Firefly[] = [];
  let seed = 4243;
  const next = () => {
    seed = (seed * 48271) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < count; i++) {
    out.push({
      x: 6 + next() * 88,
      y: 42 + next() * 48,
      size: 2.5 + next() * 3.5,
      delay: next() * 4.5,
      duration: 3.2 + next() * 3.8,
    });
  }
  return out;
}

/** Constelação estilizada (cruz do sul) */
const CONSTELLATION = [2, 7, 11, 18, 23, 29] as const;

function useNightMotion() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const nightOpacity = useTransform(
    scrollYProgress,
    [0.62, 0.74, 0.88],
    [0, 0.55, 1],
  );
  const moonY = useTransform(scrollYProgress, [0.62, 0.85], [48, 0]);
  const fireflyOpacity = useTransform(scrollYProgress, [0.7, 0.82], [0, 1]);
  return { reduceMotion, nightOpacity, moonY, fireflyOpacity };
}

/** Lua + estrelas — atrás das serras */
export function NightStarField() {
  const { reduceMotion, nightOpacity, moonY } = useNightMotion();
  const stars = useMemo(
    () => buildStars(reduceMotion ? 28 : 48),
    [reduceMotion],
  );
  const constellationPts = CONSTELLATION.map((i) => stars[i]).filter(Boolean);

  return (
    <motion.div
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      style={{ opacity: nightOpacity }}
    >
      <motion.div
        className="absolute top-[12%] left-[10%] will-change-transform sm:left-[14%]"
        style={reduceMotion ? undefined : { y: moonY }}
      >
        <div
          className="h-[min(14vw,5.5rem)] w-[min(14vw,5.5rem)] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #f7f2e4 0%, #d8c9a0 42%, rgba(216,201,160,0.2) 68%, transparent 78%)",
            boxShadow: "0 0 40px rgba(232, 210, 150, 0.18)",
          }}
        />
      </motion.div>

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {constellationPts.length > 1 ? (
          <polyline
            fill="none"
            stroke="color-mix(in oklab, var(--dourado) 55%, white)"
            strokeWidth="0.08"
            strokeOpacity="0.45"
            points={constellationPts.map((s) => `${s.x},${s.y}`).join(" ")}
          />
        ) : null}
        {stars.map((star, i) => (
          <circle
            key={i}
            cx={star.x}
            cy={star.y}
            r={star.r * 0.12}
            fill="#f6f1e7"
            opacity={star.o}
            className={
              reduceMotion
                ? undefined
                : i % 5 === 0
                  ? "star-twinkle"
                  : i % 7 === 0
                    ? "star-twinkle-slow"
                    : undefined
            }
            style={
              reduceMotion
                ? undefined
                : { animationDelay: `${(i % 9) * 0.35}s` }
            }
          />
        ))}
        {constellationPts.map((star, i) => (
          <circle
            key={`c-${i}`}
            cx={star.x}
            cy={star.y}
            r={star.r * 0.22}
            fill="var(--dourado)"
            opacity={0.85}
          />
        ))}
      </svg>
    </motion.div>
  );
}

/** Vaga-lumes — na frente do capim */
export function NightFireflies() {
  const { reduceMotion, nightOpacity, fireflyOpacity } = useNightMotion();
  const fireflies = useMemo(
    () => buildFireflies(reduceMotion ? 0 : 14),
    [reduceMotion],
  );

  return (
    <motion.div
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      style={{ opacity: reduceMotion ? nightOpacity : fireflyOpacity }}
    >
      {!reduceMotion ? (
        <div className="absolute inset-0 hidden sm:block">
          {fireflies.map((fly, i) => (
            <span
              key={i}
              className="firefly absolute rounded-full"
              style={{
                left: `${fly.x}%`,
                top: `${fly.y}%`,
                width: fly.size,
                height: fly.size,
                animationDuration: `${fly.duration}s`,
                animationDelay: `${fly.delay}s`,
              }}
            />
          ))}
        </div>
      ) : null}

      <div className={reduceMotion ? "absolute inset-0" : "absolute inset-0 sm:hidden"}>
        {[18, 42, 67, 81].map((x, i) => (
          <span
            key={x}
            className="absolute h-1.5 w-1.5 rounded-full bg-dourado/70"
            style={{
              left: `${x}%`,
              top: `${58 + i * 7}%`,
              opacity: 0.55 + i * 0.08,
              boxShadow: "0 0 8px var(--dourado)",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
