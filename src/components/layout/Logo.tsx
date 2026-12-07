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

export function Logo({
  className,
  variant = "horizontal",
  tone = "auto",
  href = "/",
  priority = false,
}: LogoProps) {
  const { theme } = useTheme();
  const [uiScheme, setUiScheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    if (tone !== "phase") return;
    const read = () => {
      const s = document.documentElement.dataset.uiScheme;
      setUiScheme(s === "dark" ? "dark" : "light");
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-ui-scheme"],
    });
    return () => mo.disconnect();
  }, [tone]);

  const mode: "color" | "cream" | "negativo" =
    tone === "cream"
      ? "cream"
      : tone === "light"
        ? "color"
        : tone === "dark"
          ? "negativo"
          : tone === "phase"
            ? uiScheme === "dark"
              ? "cream"
              : "color"
            : theme === "dark"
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
      aria-label={`${siteConfig.name} — início`}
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
