"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "horizontal" | "mark";
  tone?: "auto" | "light" | "dark";
  href?: string;
  priority?: boolean;
};

/**
 * Componente de logotipo trocável.
 * Assets oficiais em /public/brand (pacote Cerratins v1.0).
 */
export function Logo({
  className,
  variant = "horizontal",
  tone = "auto",
  href = "/",
  priority = false,
}: LogoProps) {
  const { theme } = useTheme();
  const isDark = tone === "auto" ? theme === "dark" : tone === "dark";

  const src =
    variant === "mark"
      ? isDark
        ? "/brand/simbolo-negativo.svg"
        : "/brand/simbolo-color.svg"
      : isDark
        ? "/brand/logo-horizontal-negativo.svg"
        : "/brand/logo-horizontal-color.svg";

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
