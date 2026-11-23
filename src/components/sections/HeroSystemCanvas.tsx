"use client";

import { motion, useReducedMotion } from "framer-motion";

const nodes = [
  { x: 48, y: 20, label: "API", delay: 0 },
  { x: 68, y: 16, label: "IA", delay: 0.1 },
  { x: 86, y: 28, label: "Fluxo", delay: 0.2 },
  { x: 56, y: 42, label: "Dados", delay: 0.3 },
  { x: 74, y: 50, label: "App", delay: 0.4 },
  { x: 90, y: 46, label: "Ops", delay: 0.5 },
];

const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 4],
  [1, 4],
  [2, 5],
  [4, 5],
];

export function HeroSystemCanvas() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_38%,transparent_0%,var(--background)_68%)]" />
      <motion.div
        className="sun-orb absolute top-[2%] right-[-16%] h-[70vw] max-h-[500px] min-h-[210px] w-[70vw] max-w-[500px] rounded-full opacity-75 blur-2xl sm:right-[-6%] sm:max-h-[620px] sm:max-w-[620px] md:right-[0%] md:max-h-[700px] md:max-w-[700px]"
        initial={reduceMotion ? false : { scale: 0.86, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.88 }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
      />

      <svg
        className="absolute inset-0 hidden h-full w-full opacity-85 lg:block"
        viewBox="0 0 100 70"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="hero-flow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1FA87A" stopOpacity="0.12" />
            <stop offset="45%" stopColor="#FF9F0A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FF4D1A" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {links.map(([a, b], i) => {
          const from = nodes[a];
          const to = nodes[b];
          return (
            <motion.line
              key={`${a}-${b}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="url(#hero-flow)"
              strokeWidth="0.32"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.07 }}
            />
          );
        })}

        {!reduceMotion
          ? links.map(([a, b], i) => {
              const from = nodes[a];
              const to = nodes[b];
              return (
                <motion.circle
                  key={`pulse-${a}-${b}`}
                  r="0.5"
                  fill="#FF9F0A"
                  initial={{ cx: from.x, cy: from.y, opacity: 0 }}
                  animate={{
                    cx: [from.x, to.x],
                    cy: [from.y, to.y],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    delay: 0.9 + i * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              );
            })
          : null}

        {nodes.map((node) => (
          <g key={node.label}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="1.9"
              fill="#FFF8EE"
              stroke="#1FA87A"
              strokeWidth="0.32"
              initial={reduceMotion ? false : { scale: 0.55, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.55,
                delay: 0.35 + node.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
            <motion.text
              x={node.x}
              y={node.y + 4.6}
              textAnchor="middle"
              fill="#14352F"
              style={{ fontSize: "2px", fontFamily: "var(--font-mono)" }}
              opacity={0.55}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ delay: 0.5 + node.delay }}
            >
              {node.label}
            </motion.text>
          </g>
        ))}
      </svg>

      <div className="absolute top-[16%] right-[12%] hidden h-36 w-36 rounded-full border border-ouro/30 lg:block" />
      <div className="absolute top-[42%] left-[-12%] h-52 w-52 rounded-full bg-[radial-gradient(circle,var(--brand-folha)_0%,transparent_70%)] opacity-28 blur-3xl sm:left-[-4%]" />
    </div>
  );
}
