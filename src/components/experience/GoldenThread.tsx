"use client";

import { useCallback, useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

const SECTION_IDS = [
  "inicio",
  "servicos",
  "fluxo",
  "impacto",
  "como-trabalhamos",
  "diferenciais",
  "marcas",
  "contato",
] as const;

type ThreadGeometry = {
  width: number;
  height: number;
  d: string;
};

function relativeY(el: HTMLElement, root: HTMLElement) {
  const rootTop = root.getBoundingClientRect().top + window.scrollY;
  const elTop = el.getBoundingClientRect().top + window.scrollY;
  return elTop - rootTop;
}

/**
 * Fio só na margem (rail) — ondulação leve sem cruzar texto/cards.
 * No contato, aproxima o botão pela borda externa, sem atravessar o formulário.
 */
function buildThreadPath(root: HTMLElement, mobile: boolean): ThreadGeometry {
  const width = root.clientWidth;
  const height = Math.max(root.scrollHeight, root.clientHeight);
  const margin = mobile
    ? Math.max(18, Math.min(28, width * 0.07))
    : Math.max(40, Math.min(width * 0.055, 64));
  const railX = mobile ? margin : width - margin;
  // Amplitude máxima da onda — fica no gutter, fora da coluna de conteúdo
  const wave = mobile ? Math.min(10, width * 0.025) : Math.min(18, width * 0.02);

  const points: { x: number; y: number }[] = [];

  const hero = root.querySelector<HTMLElement>("#inicio");
  const heroY = hero ? relativeY(hero, root) + hero.offsetHeight * 0.62 : 160;

  // Nasce baixo no hero, junto à margem (não atravessa o copy)
  if (mobile) {
    points.push({ x: railX, y: Math.max(100, heroY - 20) });
  } else {
    points.push({ x: railX - wave * 0.5, y: heroY });
    points.push({ x: railX, y: heroY + 80 });
  }

  SECTION_IDS.slice(1).forEach((id, index) => {
    const section = root.querySelector<HTMLElement>(`#${id}`);
    if (!section) return;
    const title =
      section.querySelector<HTMLElement>("h2") ??
      section.querySelector<HTMLElement>("h1");
    const anchor = title ?? section;
    const y =
      relativeY(anchor, root) + Math.min(anchor.offsetHeight * 0.35, 28);
    const side = index % 2 === 0 ? -1 : 1;
    // Só ondula ao longo do rail — nunca entra na coluna
    points.push({ x: railX + side * wave * 0.35, y: y - 28 });
    points.push({ x: railX, y: y });
    points.push({ x: railX - side * wave * 0.35, y: y + 28 });
  });

  const submit = root.querySelector<HTMLElement>(
    '#contato button[type="submit"], #contato [type="submit"]',
  );

  if (submit) {
    const rootRect = root.getBoundingClientRect();
    const btnRect = submit.getBoundingClientRect();
    const btnY = relativeY(submit, root) + btnRect.height * 0.5;
    // Aproxima pela borda externa do botão (direita no desktop, esquerda no mobile)
    const edgeX = mobile
      ? Math.max(margin, btnRect.left - rootRect.left - 8)
      : Math.min(
          width - margin,
          btnRect.right - rootRect.left + 8,
        );
    points.push({ x: railX, y: btnY - 48 });
    points.push({ x: edgeX, y: btnY });
  } else {
    points.push({ x: railX, y: height - 80 });
  }

  const clamped = points.map((p) => ({
    x: Math.min(Math.max(p.x, margin * 0.85), width - margin * 0.85),
    y: p.y,
  }));

  if (clamped.length < 2) {
    return { width, height, d: `M ${railX} 0 L ${railX} ${height}` };
  }

  let d = `M ${clamped[0].x.toFixed(1)} ${clamped[0].y.toFixed(1)}`;
  for (let i = 1; i < clamped.length; i++) {
    const prev = clamped[i - 1];
    const curr = clamped[i];
    const dx = curr.x - prev.x;
    const c1x = prev.x + dx * 0.35;
    const c2x = prev.x + dx * 0.65;
    d += ` C ${c1x.toFixed(1)} ${prev.y.toFixed(1)}, ${c2x.toFixed(1)} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }

  return { width, height, d };
}

export function GoldenThread({
  rootRef,
}: {
  rootRef: React.RefObject<HTMLElement | null>;
}) {
  const reduceMotion = useReducedMotion();
  const [geometry, setGeometry] = useState<ThreadGeometry | null>(null);
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start start", "end end"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.96], [0.02, 1]);

  const rebuild = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setGeometry(buildThreadPath(root, mobile));
  }, [rootRef]);

  useEffect(() => {
    rebuild();
    const root = rootRef.current;
    if (!root) return;

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(rebuild, 120);
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(root);
    window.addEventListener("resize", onResize);
    const boot = window.setTimeout(rebuild, 400);
    const boot2 = window.setTimeout(rebuild, 1200);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
      window.clearTimeout(boot);
      window.clearTimeout(boot2);
    };
  }, [rebuild, rootRef]);

  if (!geometry) return null;

  const pathProps = {
    d: geometry.d,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none" as const,
  };

  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute top-0 left-0 z-[5] overflow-hidden"
      width={geometry.width}
      height={geometry.height}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      fill="none"
    >
      {reduceMotion ? (
        <>
          <path {...pathProps} className="fio-dourado-outline" strokeWidth={5} />
          <path {...pathProps} className="fio-dourado-stroke" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <motion.path
            {...pathProps}
            className="fio-dourado-outline"
            strokeWidth={5}
            style={{ pathLength }}
          />
          <motion.path
            {...pathProps}
            className="fio-dourado-stroke"
            strokeWidth={2.25}
            style={{ pathLength }}
          />
        </>
      )}
    </svg>
  );
}
