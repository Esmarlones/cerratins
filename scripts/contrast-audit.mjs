/**
 * Auditoria de contraste da jornada "Um dia no Cerrado".
 * Rola a home em ≥25 posições (desktop 1440 + mobile 390) e lista
 * textos visíveis abaixo de 4.5:1 (3:1 para texto grande ≥24px / ≥18.5px bold).
 *
 * Uso: node scripts/contrast-audit.mjs [--base-url http://localhost:3000] [--out reports/contrast-after.json]
 */
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const BASE = process.argv.includes("--base-url")
  ? process.argv[process.argv.indexOf("--base-url") + 1]
  : "http://localhost:3000";

const outArg = process.argv.includes("--out")
  ? process.argv[process.argv.indexOf("--out") + 1]
  : "reports/contrast-after.json";

/** Simula o bug antigo: UI interpolada + texto sem painel de leitura */
const SIMULATE_BEFORE = process.argv.includes("--simulate-before");

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

const STEPS = 25;

function srgbToLin(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function relLuminance(r, g, b) {
  return (
    0.2126 * srgbToLin(r) + 0.7152 * srgbToLin(g) + 0.0722 * srgbToLin(b)
  );
}

function contrastRatio(fg, bg) {
  const L1 = relLuminance(...fg);
  const L2 = relLuminance(...bg);
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
}

function parseColor(str) {
  if (!str || str === "transparent") return null;
  const m = str.match(
    /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/,
  );
  if (m) {
    const a = m[4] === undefined ? 1 : Number(m[4]);
    if (a < 0.05) return null;
    return {
      rgb: [Number(m[1]), Number(m[2]), Number(m[3])],
      a,
    };
  }
  return null;
}

function blend(fg, bg) {
  // fg over bg with alpha
  const a = fg.a;
  return [
    fg.rgb[0] * a + bg[0] * (1 - a),
    fg.rgb[1] * a + bg[1] * (1 - a),
    fg.rgb[2] * a + bg[2] * (1 - a),
  ];
}

async function auditViewport(browser, viewport) {
  const page = await browser.newPage({
    viewport: { width: viewport.width, height: viewport.height },
    reducedMotion: "reduce",
  });
  await page.goto(BASE, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(800);

  if (SIMULATE_BEFORE) {
    await page.addStyleTag({
      content: `
        .read-surface, .read-block {
          background: transparent !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
          border-color: transparent !important;
        }
        header {
          background: color-mix(in oklab, var(--sky-bottom) 80%, transparent) !important;
          color: var(--foreground) !important;
        }
      `,
    });
  }

  const scrollHeight = await page.evaluate(() => {
    const el = document.scrollingElement || document.documentElement;
    return el.scrollHeight - el.clientHeight;
  });

  const failures = [];

  for (let i = 0; i < STEPS; i++) {
    const t = i / (STEPS - 1);
    const y = Math.round(scrollHeight * t);
    await page.evaluate(
      ({ yy, simulateBefore, t }) => {
        window.scrollTo(0, yy);
        if (!simulateBefore) return;
        // Replica o bug: foreground/nevoa em lerp contínuo → tons médios ilegíveis
        const lightFg = [18, 55, 42];
        const darkFg = [242, 239, 230];
        const lightN = [74, 85, 72];
        const darkN = [194, 206, 196];
        const mix = (a, b, u) =>
          a.map((v, i) => Math.round(v + (b[i] - v) * u));
        const toHex = ([r, g, b]) =>
          `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
        const fg = mix(lightFg, darkFg, t);
        const nv = mix(lightN, darkN, t);
        const root = document.documentElement;
        root.style.setProperty("--foreground", toHex(fg));
        root.style.setProperty("--verde", toHex(fg));
        root.style.setProperty("--nevoa", toHex(nv));
        root.style.setProperty("--muted-foreground", toHex(nv));
        root.style.setProperty("--card-foreground", toHex(fg));
        root.style.setProperty("--secondary-foreground", toHex(fg));
      },
      { yy: y, simulateBefore: SIMULATE_BEFORE, t },
    );
    await page.waitForTimeout(280);

    const sample = await page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      function parseColor(str) {
        if (!str) return null;
        const s = str.trim();
        if (!s || s === "transparent") return null;
        const rgba = s.match(
          /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/,
        );
        if (rgba) {
          const a = rgba[4] === undefined ? 1 : Number(rgba[4]);
          if (a < 0.05) return null;
          return {
            rgb: [Number(rgba[1]), Number(rgba[2]), Number(rgba[3])],
            a,
          };
        }
        const hex = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
        if (hex) {
          let h = hex[1];
          if (h.length === 3)
            h = h
              .split("")
              .map((c) => c + c)
              .join("");
          const n = parseInt(h, 16);
          return {
            rgb: [(n >> 16) & 255, (n >> 8) & 255, n & 255],
            a: 1,
          };
        }
        return null;
      }

      function blend(top, bottom) {
        const a = top.a;
        return [
          top.rgb[0] * a + bottom[0] * (1 - a),
          top.rgb[1] * a + bottom[1] * (1 - a),
          top.rgb[2] * a + bottom[2] * (1 - a),
        ];
      }

      function effectiveBg(el) {
        let node = el;
        let acc = null;
        while (node && node !== document.documentElement) {
          const st = getComputedStyle(node);
          const bg = parseColor(st.backgroundColor);
          if (bg) {
            acc = acc ? { rgb: blend(acc, bg.rgb), a: 1 } : bg;
            if (acc.a >= 0.92) {
              return acc.rgb.map((c) => Math.round(c));
            }
            // continue compositing under
            if (acc.a < 1) {
              // keep walking with partial
            }
          }
          node = node.parentElement;
        }
        // Sky fallback from CSS vars painted on body/html
        const root = getComputedStyle(document.documentElement);
        const sky =
          parseColor(root.getPropertyValue("--sky-bottom").trim()) ||
          parseColor(root.backgroundColor) ||
          parseColor(getComputedStyle(document.body).backgroundColor);
        const skyRgb = sky ? sky.rgb : [246, 241, 231];
        if (!acc) return skyRgb.map((c) => Math.round(c));
        return blend(acc, skyRgb).map((c) => Math.round(c));
      }

      function cssPath(el) {
        if (el.id) return `#${el.id}`;
        const parts = [];
        let n = el;
        while (n && n.nodeType === 1 && parts.length < 5) {
          let part = n.tagName.toLowerCase();
          if (n.classList?.length) {
            part +=
              "." +
              [...n.classList]
                .slice(0, 2)
                .map((c) => CSS.escape(c))
                .join(".");
          }
          parts.unshift(part);
          n = n.parentElement;
        }
        return parts.join(" > ");
      }

      const selectors = "h1,h2,h3,h4,p,a,li,span,button,label,td,th";
      const nodes = [...document.querySelectorAll(selectors)];
      const out = [];

      for (const el of nodes) {
        const rect = el.getBoundingClientRect();
        if (rect.width < 2 || rect.height < 2) continue;
        if (rect.bottom < 0 || rect.top > vh || rect.right < 0 || rect.left > vw)
          continue;
        // Require meaningful visibility in viewport
        const visibleH =
          Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
        if (visibleH < Math.min(12, rect.height * 0.4)) continue;

        const st = getComputedStyle(el);
        if (st.visibility === "hidden" || st.display === "none") continue;
        if (Number(st.opacity) < 0.35) continue;

        const text = (el.innerText || "").trim().replace(/\s+/g, " ");
        if (!text || text.length < 2) continue;
        // Skip if only child-driven (avoid double counting deep nests with same text)
        if (
          el.children.length > 0 &&
          [...el.children].some((c) => (c.innerText || "").trim() === text)
        ) {
          continue;
        }

        const color = parseColor(st.color);
        if (!color) continue;
        const bg = effectiveBg(el);
        const fg = color.a < 1 ? blend(color, bg) : color.rgb;

        const fontSize = parseFloat(st.fontSize) || 16;
        const fontWeight = parseInt(st.fontWeight, 10) || 400;
        const large =
          fontSize >= 24 || (fontSize >= 18.5 && fontWeight >= 700);
        const minRatio = large ? 3 : 4.5;

        out.push({
          text: text.slice(0, 80),
          selector: cssPath(el),
          fontSize,
          fontWeight,
          large,
          minRatio,
          fg: fg.map((c) => Math.round(c)),
          bg,
        });
      }
      return out;
    });

    for (const item of sample) {
      const ratio = contrastRatio(item.fg, item.bg);
      if (ratio + 1e-6 < item.minRatio) {
        failures.push({
          viewport: viewport.name,
          scrollPct: Math.round(t * 100),
          scrollY: y,
          ratio: Math.round(ratio * 100) / 100,
          minRatio: item.minRatio,
          large: item.large,
          selector: item.selector,
          text: item.text,
          fg: item.fg,
          bg: item.bg,
          fontSize: item.fontSize,
        });
      }
    }
  }

  await page.close();

  // Deduplicate similar failures
  const seen = new Set();
  const unique = [];
  for (const f of failures) {
    const key = `${f.viewport}|${f.scrollPct}|${f.selector}|${f.text}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(f);
  }
  return unique;
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const all = [];
  for (const vp of VIEWPORTS) {
    console.log(`Auditing ${vp.name} ${vp.width}x${vp.height}…`);
    const fails = await auditViewport(browser, vp);
    console.log(`  → ${fails.length} falhas`);
    all.push(...fails);
  }
  await browser.close();

  const report = {
    baseUrl: BASE,
    mode: SIMULATE_BEFORE ? "before-simulated" : "after",
    generatedAt: new Date().toISOString(),
    steps: STEPS,
    viewports: VIEWPORTS.map((v) => v.name),
    failureCount: all.length,
    failures: all,
  };

  const outPath = path.resolve(outArg);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), "utf8");
  console.log(`\nRelatório: ${outPath}`);
  console.log(`Total de falhas: ${all.length}`);
  if (all.length) {
    console.log("\nAmostra:");
    for (const f of all.slice(0, 15)) {
      console.log(
        `  [${f.viewport} @${f.scrollPct}%] ${f.ratio}:1 < ${f.minRatio}:1 — ${f.selector} — "${f.text}"`,
      );
    }
  }
  process.exit(all.length ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
