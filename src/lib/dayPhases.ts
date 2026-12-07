export type DayPhase = "amanhecer" | "dia" | "por-do-sol" | "noite";
export type UiScheme = "light" | "dark";

/** Céu — pode interpolar livremente */
export type SkyColors = {
  skyTop: string;
  skyBottom: string;
  layerFar: string;
  layerMid: string;
  layerNear: string;
  grass: string;
};

/**
 * Tokens de UI por fase — NUNCA interpolados.
 * Troca por limiar + CSS transition ~300ms.
 */
export type UiTokens = {
  foreground: string;
  background: string;
  panel: string;
  muted: string;
  nevoa: string;
  border: string;
  /** Acento de texto (≥4.5:1 no painel da fase) */
  dourado: string;
  /** Preenchimento de CTA — fixo brilhante */
  douradoFill: string;
  terracota: string;
  /** Texto sobre dourado (sempre escuro) */
  onDourado: string;
  scheme: UiScheme;
};

export type PhaseColors = SkyColors & UiTokens;

/**
 * Paletas fixas.
 * amanhecer/dia = texto escuro sobre céu claro
 * por-do-sol/noite = texto claro sobre céu escuro (pôr redesenhado: terracota/roxo profundo, sem marrom médio)
 */
export const dayPhases: Record<DayPhase, PhaseColors> = {
  amanhecer: {
    skyTop: "#f5d7b8",
    skyBottom: "#f7f2e8",
    layerFar: "#8a9e8c",
    layerMid: "#3f5e4a",
    layerNear: "#1f3d2e",
    grass: "#c8932b",
    foreground: "#12372a",
    background: "#f7f2e8",
    panel: "rgba(255, 252, 247, 0.88)",
    muted: "#ebe4d6",
    nevoa: "#4a5548",
    border: "rgba(18, 55, 42, 0.16)",
    dourado: "#8a6414",
    douradoFill: "#c8932b",
    terracota: "#a8512f",
    onDourado: "#12372a",
    scheme: "light",
  },
  dia: {
    skyTop: "#d4ebe4",
    skyBottom: "#f4f7f2",
    layerFar: "#8eaaa0",
    layerMid: "#456650",
    layerNear: "#234536",
    grass: "#b98528",
    foreground: "#0f2f24",
    background: "#f4f7f2",
    panel: "rgba(255, 255, 252, 0.9)",
    muted: "#e2ebe6",
    nevoa: "#45524a",
    border: "rgba(15, 47, 36, 0.14)",
    dourado: "#8a6414",
    douradoFill: "#c8932b",
    terracota: "#a8512f",
    onDourado: "#12372a",
    scheme: "light",
  },
  "por-do-sol": {
    skyTop: "#4a1f2e",
    skyBottom: "#2a1420",
    layerFar: "#3a2830",
    layerMid: "#241820",
    layerNear: "#140e14",
    grass: "#c47a2e",
    foreground: "#f6efe4",
    background: "#2a1420",
    panel: "rgba(28, 16, 24, 0.86)",
    muted: "#3a2430",
    nevoa: "#d4c4b4",
    border: "rgba(246, 239, 228, 0.16)",
    dourado: "#e0b45a",
    douradoFill: "#c8932b",
    terracota: "#d4784a",
    onDourado: "#12372a",
    scheme: "dark",
  },
  noite: {
    skyTop: "#0a121c",
    skyBottom: "#0d1f18",
    layerFar: "#152028",
    layerMid: "#0c1a14",
    layerNear: "#060e0c",
    grass: "#8a6a28",
    foreground: "#f2efe6",
    background: "#0d1f18",
    panel: "rgba(12, 28, 22, 0.88)",
    muted: "#152820",
    nevoa: "#c2cec4",
    border: "rgba(242, 239, 230, 0.14)",
    dourado: "#e0b45a",
    douradoFill: "#c8932b",
    terracota: "#c46a45",
    onDourado: "#12372a",
    scheme: "dark",
  },
};

/** Header — verde-cerrado escuro translúcido */
export const headerTokens = {
  bg: "rgba(18, 55, 42, 0.82)",
  bgScrolled: "rgba(18, 55, 42, 0.92)",
  fg: "#f2efe6",
  muted: "#d2ddd4",
  border: "rgba(242, 239, 230, 0.14)",
} as const;

const phaseOrder: DayPhase[] = ["amanhecer", "dia", "por-do-sol", "noite"];
const STOP_BOUNDS = [0, 0.22, 0.48, 0.72, 1] as const;

/** Progresso 0–1 → céu (from/to + t contínuo) */
export function progressToPhase(progress: number): {
  from: DayPhase;
  to: DayPhase;
  t: number;
} {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < STOP_BOUNDS.length - 1; i++) {
    if (p <= STOP_BOUNDS[i + 1] || i === STOP_BOUNDS.length - 2) {
      const start = STOP_BOUNDS[i];
      const end = STOP_BOUNDS[i + 1];
      const t = end === start ? 0 : (p - start) / (end - start);
      return {
        from: phaseOrder[i],
        to: phaseOrder[Math.min(i + 1, phaseOrder.length - 1)],
        t: Math.max(0, Math.min(1, t)),
      };
    }
  }
  return { from: "noite", to: "noite", t: 1 };
}

/**
 * Fase de UI discreta — snap nos limiares (sem meio-termo).
 * Pôr do sol começa em 0.48: céu já é escuro o bastante para texto claro.
 */
export function progressToUiPhase(progress: number): DayPhase {
  const p = Math.max(0, Math.min(1, progress));
  if (p < 0.22) return "amanhecer";
  if (p < 0.48) return "dia";
  if (p < 0.72) return "por-do-sol";
  return "noite";
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r: number, g: number, b: number) {
  const to = (v: number) =>
    Math.round(Math.max(0, Math.min(255, v)))
      .toString(16)
      .padStart(2, "0");
  return `#${to(r)}${to(g)}${to(b)}`;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpHex(a: string, b: string, t: number) {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  return rgbToHex(lerp(ar, br, t), lerp(ag, bg, t), lerp(ab, bb, t));
}

/** Só o céu/camadas interpolam */
export function mixSky(from: DayPhase, to: DayPhase, t: number): SkyColors {
  const A = dayPhases[from];
  const B = dayPhases[to];
  const ease = t * t * (3 - 2 * t);
  return {
    skyTop: lerpHex(A.skyTop, B.skyTop, ease),
    skyBottom: lerpHex(A.skyBottom, B.skyBottom, ease),
    layerFar: lerpHex(A.layerFar, B.layerFar, ease),
    layerMid: lerpHex(A.layerMid, B.layerMid, ease),
    layerNear: lerpHex(A.layerNear, B.layerNear, ease),
    grass: lerpHex(A.grass, B.grass, ease),
  };
}

export function applyPhaseToElement(
  el: HTMLElement,
  sky: SkyColors,
  ui: UiTokens,
  uiPhase: DayPhase,
  progress: number,
) {
  // Céu (pode mudar continuamente)
  el.style.setProperty("--sky-top", sky.skyTop);
  el.style.setProperty("--sky-bottom", sky.skyBottom);
  el.style.setProperty("--layer-far", sky.layerFar);
  el.style.setProperty("--layer-mid", sky.layerMid);
  el.style.setProperty("--layer-near", sky.layerNear);
  el.style.setProperty("--grass", sky.grass);

  // UI (snap — transição via CSS)
  el.style.setProperty("--foreground", ui.foreground);
  el.style.setProperty("--background", ui.background);
  el.style.setProperty("--areia", ui.background);
  el.style.setProperty("--areia-elevada", ui.panel);
  el.style.setProperty("--verde", ui.foreground);
  el.style.setProperty("--nevoa", ui.nevoa);
  el.style.setProperty("--dourado", ui.dourado);
  el.style.setProperty("--dourado-fill", ui.douradoFill);
  el.style.setProperty("--terracota", ui.terracota);
  el.style.setProperty("--muted", ui.muted);
  el.style.setProperty("--muted-foreground", ui.nevoa);
  el.style.setProperty("--panel", ui.panel);
  el.style.setProperty("--card", ui.panel);
  el.style.setProperty("--card-foreground", ui.foreground);
  el.style.setProperty("--border", ui.border);
  el.style.setProperty("--primary", ui.douradoFill);
  el.style.setProperty("--primary-foreground", ui.onDourado);
  el.style.setProperty("--secondary-foreground", ui.foreground);
  el.style.setProperty("--on-dourado", ui.onDourado);

  el.style.setProperty("--journey-progress", String(progress));
  const night =
    progress < 0.62 ? 0 : progress > 0.88 ? 1 : (progress - 0.62) / 0.26;
  el.style.setProperty("--night-opacity", String(night));

  el.dataset.uiPhase = uiPhase;
  el.dataset.uiScheme = ui.scheme;
}

export function applyHeaderTokens(el: HTMLElement) {
  el.style.setProperty("--header-bg", headerTokens.bg);
  el.style.setProperty("--header-bg-scrolled", headerTokens.bgScrolled);
  el.style.setProperty("--header-fg", headerTokens.fg);
  el.style.setProperty("--header-muted", headerTokens.muted);
  el.style.setProperty("--header-border", headerTokens.border);
}
