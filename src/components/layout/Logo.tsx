"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "horizontal" | "mark";
  /**
   * cream — mono branco (header escuro)
   * light — colorido
   * dark — negativo
   * phase — troca com data-ui-scheme (footer)
   * auto — tema do site
   */
  tone?: "auto" | "light" | "dark" | "cream" | "phase";
  href?: string;
  priority?: boolean;
};

function pickSrc(
  variant: "horizontal" | "mark",
  mode: "color" | "cream" | "negativo",
) {
  if (variant === "mark") {
    return mode === "color"
      ? "/brand/simbolo-color.svg"
      : "/brand/simbolo-negativo.svg";
  }
  if (mode === "cream") return "/brand/logo-horizontal-mono-branco.svg";
  if (mode === "negativo") return "/brand/logo-horizontal-negativo.svg";
  return "/brand/logo-horizontal-color.svg";
}

/** Luminância relativa 0–1 a partir de hex/rgb do --foreground; null se inválido */
function foregroundLuminance(value: string): number | null {
  let r = 0;
  let g = 0;
  let b = 0;
  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const h = hex[1];
    const full =
      h.length === 3
        ? h
            .split("")
            .map((c) => c + c)
            .join("")
        : h;
    const n = parseInt(full, 16);
    r = (n >> 16) & 255;
    g = (n >> 8) & 255;
    b = n & 255;
  } else {
    const rgb = value.match(
      /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i,
    );
    if (!rgb) return null;
    r = Number(rgb[1]);
    g = Number(rgb[2]);
    b = Number(rgb[3]);
  }
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

export function Logo({
  className,
  variant = "horizontal",
  tone = "auto",
  href = "/",
  priority = false,
}: LogoProps) {
  const { theme } = useTheme();
  /** Superfície escura → mono branco (acompanha o texto do footer) */
  const [surfaceDark, setSurfaceDark] = useState(theme === "dark");

  useEffect(() => {
    if (tone !== "phase") return;

    const read = () => {
      const scheme = document.documentElement.dataset.uiScheme;
      if (scheme === "dark" || scheme === "light") {
        setSurfaceDark(scheme === "dark");
        return;
      }
      if (document.documentElement.classList.contains("dark")) {
        setSurfaceDark(true);
        return;
      }
      const fg = getComputedStyle(document.documentElement)
        .getPropertyValue("--foreground")
        .trim();
      const lum = foregroundLuminance(fg);
      if (lum !== null) {
        setSurfaceDark(lum > 0.55);
        return;
      }
      setSurfaceDark(theme === "dark");
    };

    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-ui-scheme", "class", "style"],
    });
    return () => mo.disconnect();
  }, [tone, theme]);

  const surfaceIsDark = tone === "phase" ? surfaceDark : theme === "dark";

  const mode: "color" | "cream" | "negativo" =
    tone === "cream"
      ? "cream"
      : tone === "light"
        ? "color"
        : tone === "dark"
          ? "negativo"
          : tone === "phase"
            ? surfaceIsDark
              ? "cream"
              : "color"
            : surfaceIsDark
              ? "cream"
              : "color";

  const src = pickSrc(variant, mode);
  const width = variant === "mark" ? 40 : 168;
  const height = variant === "mark" ? 40 : 42;

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex max-w-full items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      aria-label={`${siteConfig.name}, início`}
    >
      <Image
        src={src}
        alt={siteConfig.name}
        width={width}
        height={height}
        priority={priority}
        unoptimized
        className={cn(
          "h-auto w-auto",
          variant === "horizontal"
            ? "max-h-7 max-w-[132px] sm:max-h-9 sm:max-w-[168px] md:max-h-10"
            : "h-8 w-8 sm:h-9 sm:w-9",
        )}
      />
    </Link>
  );
}
