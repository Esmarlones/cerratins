"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

type Point = {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
};

type CircuitLink = {
  a: number;
  b: number;
  life: number;
};

const GOLD = "200, 147, 43";
const GREEN = "18, 55, 42";
const CONNECT_RADIUS = 120;
const MOUSE_RADIUS = 160;

function reliefY(xNorm: number, width: number, height: number) {
  const t = xNorm;
  return (
    height * 0.42 +
    Math.sin(t * Math.PI * 1.6) * height * 0.08 +
    Math.sin(t * Math.PI * 3.2 + 0.4) * height * 0.045 +
    Math.cos(t * Math.PI * 0.7) * height * 0.03
  );
}

function createPoints(width: number, height: number, count: number): Point[] {
  const list: Point[] = [];

  for (let i = 0; i < count; i++) {
    const xNorm = Math.random();
    const x = xNorm * width;
    const ridge = reliefY(xNorm, width, height);
    const band = Math.random();
    let y: number;
    if (band < 0.55) {
      y = ridge + (Math.random() - 0.5) * height * 0.18;
    } else if (band < 0.8) {
      y = ridge + height * 0.12 + Math.random() * height * 0.22;
    } else {
      y = Math.random() * height * 0.35;
    }

    list.push({
      x,
      y,
      ox: x,
      oy: y,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      r: 1.1 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return list;
}

export function HeroSystemCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let points: Point[] = [];
    let circuits: CircuitLink[] = [];
    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let time = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      tiltX: 0,
      tiltY: 0,
    };

    const isCoarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent!.clientWidth;
      height = parent!.clientHeight;
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const density = width < 640 ? 70 : width < 1024 ? 110 : 150;
      points = createPoints(width, height, density);
      circuits = [];
    }

    function connectNear(cx: number, cy: number) {
      const nearby: number[] = [];
      for (let i = 0; i < points.length; i++) {
        const dx = points[i].x - cx;
        const dy = points[i].y - cy;
        if (dx * dx + dy * dy < CONNECT_RADIUS * CONNECT_RADIUS) {
          nearby.push(i);
        }
      }
      for (let i = 0; i < nearby.length; i++) {
        for (let j = i + 1; j < nearby.length; j++) {
          circuits.push({ a: nearby[i], b: nearby[j], life: 1 });
        }
      }
      if (circuits.length > 80) {
        circuits.splice(0, circuits.length - 80);
      }
    }

    function onPointerMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    }

    function onPointerDown(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
      if (!reduceMotion) connectNear(x, y);
    }

    function onOrientation(e: DeviceOrientationEvent) {
      if (e.gamma == null || e.beta == null) return;
      pointer.tiltX = Math.max(-1, Math.min(1, e.gamma / 30));
      pointer.tiltY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    }

    function drawStatic() {
      ctx!.clearRect(0, 0, width, height);
      // Soft topographic guides
      ctx!.strokeStyle = `rgba(${GREEN}, 0.06)`;
      ctx!.lineWidth = 1;
      for (let g = 0; g < 4; g++) {
        ctx!.beginPath();
        for (let x = 0; x <= width; x += 8) {
          const y =
            reliefY(x / width, width, height) +
            g * height * 0.07 -
            height * 0.08;
          if (x === 0) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        ctx!.stroke();
      }

      for (const p of points) {
        ctx!.beginPath();
        ctx!.arc(p.ox, p.oy, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${GOLD}, ${0.35 + (p.r / 3) * 0.25})`;
        ctx!.fill();
      }

      // A few fixed soft connections along the ridge
      ctx!.strokeStyle = `rgba(${GOLD}, 0.12)`;
      ctx!.lineWidth = 1;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < Math.min(i + 8, points.length); j++) {
          const b = points[j];
          const dx = a.ox - b.ox;
          const dy = a.oy - b.oy;
          const d2 = dx * dx + dy * dy;
          if (d2 < 70 * 70) {
            ctx!.beginPath();
            ctx!.moveTo(a.ox, a.oy);
            ctx!.lineTo(b.ox, b.oy);
            ctx!.stroke();
          }
        }
      }
    }

    function frame() {
      time += 0.016;
      ctx!.clearRect(0, 0, width, height);

      // Topographic whisper lines
      ctx!.strokeStyle = `rgba(${GREEN}, 0.05)`;
      ctx!.lineWidth = 1;
      for (let g = 0; g < 5; g++) {
        ctx!.beginPath();
        for (let x = 0; x <= width; x += 10) {
          const y =
            reliefY(x / width, width, height) +
            g * height * 0.065 -
            height * 0.06 +
            Math.sin(time * 0.3 + g) * 2;
          if (x === 0) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        ctx!.stroke();
      }

      const autoX =
        width * (0.5 + Math.sin(time * 0.25) * 0.28 + pointer.tiltX * 0.12);
      const autoY =
        height * (0.45 + Math.cos(time * 0.22) * 0.18 + pointer.tiltY * 0.1);
      const mx = pointer.active ? pointer.x : isCoarse ? autoX : -9999;
      const my = pointer.active ? pointer.y : isCoarse ? autoY : -9999;
      const influence = pointer.active || isCoarse;

      for (const p of points) {
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;

        if (influence && dist < MOUSE_RADIUS) {
          const force = (1 - dist / MOUSE_RADIUS) * 0.55;
          p.vx += (dx / dist) * force * 0.35;
          p.vy += (dy / dist) * force * 0.35;
        }

        // Drift home + breeze
        p.vx += (p.ox - p.x) * 0.012;
        p.vy += (p.oy - p.y) * 0.012;
        p.vx += Math.sin(time * 0.7 + p.phase) * 0.01;
        p.vy += Math.cos(time * 0.55 + p.phase) * 0.008;

        p.vx *= 0.9;
        p.vy *= 0.9;
        p.x += p.vx;
        p.y += p.vy;
      }

      // Ambient neighbor lines
      ctx!.lineWidth = 1;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        let links = 0;
        for (let j = i + 1; j < points.length && links < 3; j++) {
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 85 * 85) {
            const alpha = 0.1 * (1 - Math.sqrt(d2) / 85);
            ctx!.strokeStyle = `rgba(${GOLD}, ${alpha})`;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
            links++;
          }
        }
      }

      // Circuit clicks
      for (let i = circuits.length - 1; i >= 0; i--) {
        const link = circuits[i];
        link.life -= 0.008;
        if (link.life <= 0) {
          circuits.splice(i, 1);
          continue;
        }
        const a = points[link.a];
        const b = points[link.b];
        if (!a || !b) continue;
        ctx!.strokeStyle = `rgba(${GOLD}, ${0.55 * link.life})`;
        ctx!.lineWidth = 1.4;
        ctx!.beginPath();
        ctx!.moveTo(a.x, a.y);
        ctx!.lineTo(b.x, b.y);
        ctx!.stroke();
      }

      // Points
      for (const p of points) {
        const pulse = 0.55 + Math.sin(time * 1.4 + p.phase) * 0.2;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${GOLD}, ${pulse})`;
        ctx!.fill();
      }

      // Soft cursor field
      if (influence && mx > 0) {
        const grd = ctx!.createRadialGradient(mx, my, 0, mx, my, MOUSE_RADIUS);
        grd.addColorStop(0, `rgba(${GOLD}, 0.08)`);
        grd.addColorStop(1, `rgba(${GOLD}, 0)`);
        ctx!.fillStyle = grd;
        ctx!.fillRect(mx - MOUSE_RADIUS, my - MOUSE_RADIUS, MOUSE_RADIUS * 2, MOUSE_RADIUS * 2);
      }

      raf = requestAnimationFrame(frame);
    }

    resize();

    if (reduceMotion) {
      drawStatic();
    } else {
      raf = requestAnimationFrame(frame);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("deviceorientation", onOrientation);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, [reduceMotion]);

  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden bg-areia"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(200,147,43,0.08),transparent_50%),radial-gradient(ellipse_at_85%_70%,rgba(18,55,42,0.06),transparent_45%)]" />
    </div>
  );
}
