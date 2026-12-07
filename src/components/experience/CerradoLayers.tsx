"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  NightFireflies,
  NightStarField,
} from "@/components/experience/NightSky";
import { Buriti, CerradoTree } from "@/components/experience/CerradoTrees";

/**
 * Camadas fixas do Cerrado.
 * Sol chapado atrás da serra; árvores SVG por espécie; parallax.
 */
export function CerradoLayers() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  const yFar = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const yChapada = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const yTreesMid = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yTreesNear = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const yGrass = useTransform(scrollYProgress, [0, 1], ["0%", "52%"]);

  // Arco atrás do horizonte — bottom baixo o bastante para a serra cobrir parte do disco
  const sunLeft = useTransform(
    scrollYProgress,
    [0, 0.25, 0.48, 0.62],
    ["78%", "62%", "38%", "18%"],
  );
  const sunBottom = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.58, 0.68],
    ["26%", "30%", "28%", "22%", "14%"],
  );
  const sunOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 0.58, 0.68],
    [1, 1, 0.5, 0],
  );

  const farStyle = reduceMotion ? undefined : { y: yFar };
  const chapadaStyle = reduceMotion ? undefined : { y: yChapada };
  const treesMidStyle = reduceMotion ? undefined : { y: yTreesMid };
  const treesNearStyle = reduceMotion ? undefined : { y: yTreesNear };
  const grassStyle = reduceMotion ? undefined : { y: yGrass };
  const sunScrollStyle = reduceMotion
    ? { left: "72%", bottom: "26%", opacity: 0.95 }
    : { left: sunLeft, bottom: sunBottom, opacity: sunOpacity };

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Céu */}
      <div
        className="absolute inset-0 transition-[background] duration-300"
        style={{
          background:
            "linear-gradient(180deg, var(--sky-top, #f5d7b8) 0%, var(--sky-bottom, #f7f2e8) 72%)",
        }}
      />

      {/* Sol chapado + halo — atrás da serra */}
      <motion.div
        className="absolute will-change-transform"
        style={sunScrollStyle}
      >
        <motion.div
          className="relative -translate-x-1/2"
          initial={
            reduceMotion ? false : { y: 70, opacity: 0.3 }
          }
          animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* halo */}
          <div
            className="absolute top-1/2 left-1/2 h-[min(42vw,16rem)] w-[min(42vw,16rem)] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--dourado-fill, #c8932b) 35%, transparent) 0%, transparent 68%)",
              filter: "blur(8px)",
            }}
          />
          {/* disco sólido */}
          <div
            className="relative h-[min(14vw,5.5rem)] w-[min(14vw,5.5rem)] rounded-full sm:h-[min(11vw,6rem)] sm:w-[min(11vw,6rem)]"
            style={{ backgroundColor: "var(--dourado-fill, #c8932b)" }}
          />
        </motion.div>
      </motion.div>

      <NightStarField />

      {/* Serra distante */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[56%] will-change-transform"
        style={farStyle}
      >
        <svg
          className="absolute inset-x-0 bottom-[16%] h-[58%] w-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="var(--layer-far, #8a9e8c)"
            d="M0 220 C180 160 280 240 420 180 C560 120 700 90 860 140 C1000 180 1160 110 1440 150 L1440 320 L0 320 Z"
            opacity="0.55"
          />
        </svg>
        {/* árvores distantes — dessaturadas / claras */}
        <svg
          className="absolute inset-x-0 bottom-[14%] h-[50%] w-full text-[color:var(--layer-far,#8a9e8c)]"
          viewBox="0 0 1440 280"
          preserveAspectRatio="xMidYMax slice"
        >
          <CerradoTree x={120} y={260} scale={0.55} opacity={0.45} />
          <Buriti x={980} y={255} scale={0.5} opacity={0.4} />
          <CerradoTree x={1280} y={265} scale={0.48} opacity={0.38} />
        </svg>
      </motion.div>

      {/* Chapada */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[50%] will-change-transform"
        style={chapadaStyle}
      >
        <svg
          className="absolute inset-x-0 bottom-[6%] h-[62%] w-full"
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
        >
          <path
            fill="var(--layer-mid, #3f5e4a)"
            d="M0 200 C200 150 340 230 520 170 C700 110 860 130 1040 160 C1200 186 1320 140 1440 160 L1440 360 L0 360 Z"
            opacity="0.78"
          />
        </svg>
        <svg
          className="absolute inset-x-0 bottom-[4%] h-[55%] w-full text-[color:var(--layer-mid,#3f5e4a)]"
          viewBox="0 0 1440 320"
          preserveAspectRatio="xMidYMax slice"
        >
          <Buriti x={260} y={300} scale={0.72} opacity={0.7} />
          <CerradoTree x={520} y={305} scale={0.65} opacity={0.65} />
          <Buriti x={1100} y={295} scale={0.78} opacity={0.72} />
        </svg>
      </motion.div>

      {/* Vegetação média */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[40%] will-change-transform"
        style={treesMidStyle}
      >
        <svg
          className="absolute inset-x-0 bottom-0 h-full w-full text-[color:var(--layer-near,#1f3d2e)]"
          viewBox="0 0 1440 400"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            fill="currentColor"
            opacity="0.85"
            d="M0 320 C240 290 480 340 720 310 C960 280 1200 320 1440 300 L1440 400 L0 400 Z"
          />
          <Buriti x={160} y={330} scale={1.05} opacity={0.92} />
          <CerradoTree x={340} y={335} scale={0.95} opacity={0.88} />
          <Buriti x={1020} y={325} scale={1.15} opacity={0.95} />
          <CerradoTree x={1220} y={340} scale={0.9} opacity={0.9} />
          <Buriti x={1360} y={335} scale={0.85} opacity={0.85} />
        </svg>
      </motion.div>

      {/* Primeiro plano — poucos indivíduos maiores */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[34%] will-change-transform sm:h-[36%]"
        style={treesNearStyle}
      >
        <svg
          className="absolute inset-x-0 bottom-0 hidden h-full w-full text-[color:var(--layer-near,#1f3d2e)] sm:block"
          viewBox="0 0 1440 360"
          preserveAspectRatio="xMidYMax slice"
        >
          <CerradoTree x={70} y={350} scale={1.15} opacity={1} />
          <Buriti x={1320} y={345} scale={1.25} opacity={1} />
        </svg>
      </motion.div>

      {/* Capim */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[26%] will-change-transform sm:h-[30%]"
        style={grassStyle}
      >
        <svg
          className="absolute inset-x-0 bottom-0 h-full w-full overflow-visible"
          viewBox="0 0 1440 280"
          preserveAspectRatio="none"
        >
          <g
            className={reduceMotion ? undefined : "capim-sway"}
            stroke="var(--grass, #c8932b)"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          >
            {Array.from({ length: 36 }).map((_, i) => {
              const x = 20 + i * 40;
              const h = 70 + ((i * 17) % 50);
              return (
                <path
                  key={i}
                  d={`M${x} 280 Q${x + (i % 2 === 0 ? 10 : -8)} ${280 - h * 0.55} ${x + (i % 3) * 2} ${280 - h}`}
                  opacity={0.45 + ((i % 5) * 0.08)}
                />
              );
            })}
          </g>
          <g
            className={`hidden sm:block ${reduceMotion ? "" : "capim-sway-slow"}`}
            stroke="var(--grass, #c8932b)"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
          >
            {Array.from({ length: 28 }).map((_, i) => {
              const x = 40 + i * 50;
              const h = 50 + ((i * 13) % 40);
              return (
                <path
                  key={`f-${i}`}
                  d={`M${x} 280 Q${x - 12} ${280 - h * 0.5} ${x + 4} ${280 - h}`}
                  opacity={0.3}
                />
              );
            })}
          </g>
        </svg>
      </motion.div>

      <NightFireflies />

      {/* Véu de leitura à esquerda (sem caixa) */}
      <div className="absolute inset-y-0 left-0 w-[min(58%,40rem)] bg-gradient-to-r from-[color-mix(in_oklab,var(--sky-bottom)_78%,transparent)] via-[color-mix(in_oklab,var(--sky-bottom)_35%,transparent)] to-transparent" />
      <div className="absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-[color-mix(in_oklab,var(--sky-top)_40%,transparent)] to-transparent" />
    </div>
  );
}
