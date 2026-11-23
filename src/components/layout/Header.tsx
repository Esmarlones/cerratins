"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { headerCta, mainNav } from "@/content/navigation";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Logo } from "@/components/layout/Logo";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-4">
      <div
        className={cn(
          "mx-auto flex h-12 max-w-6xl items-center justify-between gap-2 rounded-full border px-2.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 sm:h-16 sm:gap-3 sm:px-5",
          scrolled || open
            ? "border-border bg-background/80 shadow-soft backdrop-blur-2xl"
            : "border-white/10 bg-background/30 backdrop-blur-md",
        )}
      >
        <Logo priority className="min-w-0 shrink" />

        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex"
          aria-label="Principal"
        >
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <Button
            href={headerCta.href}
            size="sm"
            variant="accent"
            className="hidden sm:inline-flex"
          >
            {headerCta.label}
          </Button>
          <button
            type="button"
            className="tap-target inline-flex items-center justify-center rounded-full border border-border lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden className="relative block h-3.5 w-4">
              <span
                className={cn(
                  "absolute top-0 left-0 block h-0.5 w-4 origin-center bg-foreground transition-transform duration-300",
                  open && "top-1.5 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute top-1.5 left-0 block h-0.5 w-4 bg-foreground transition-opacity duration-300",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute top-3 left-0 block h-0.5 w-4 origin-center bg-foreground transition-transform duration-300",
                  open && "top-1.5 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-3 top-[calc(max(0.75rem,env(safe-area-inset-top))+3.25rem)] z-50 max-h-[min(70svh,calc(100svh-5rem))] overflow-y-auto rounded-3xl border border-border bg-background/97 shadow-soft backdrop-blur-2xl lg:hidden"
      >
        <nav className="flex flex-col gap-1 px-3 py-4" aria-label="Mobile">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-4 py-3.5 text-base font-medium text-foreground active:bg-muted/60"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Button
            href={headerCta.href}
            variant="accent"
            className="mt-2 w-full"
            onClick={() => setOpen(false)}
          >
            {headerCta.label}
          </Button>
        </nav>
      </div>

      {open ? (
        <button
          type="button"
          aria-label="Fechar menu"
          className="fixed inset-0 z-40 bg-carvao/25 backdrop-blur-[2px] lg:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}
    </header>
  );
}
