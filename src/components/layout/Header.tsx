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
    const onScroll = () => setScrolled(window.scrollY > 12);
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
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || open ? "shadow-soft" : "",
      )}
      style={{
        backgroundColor:
          scrolled || open
            ? "var(--header-bg-scrolled)"
            : "var(--header-bg)",
        borderColor:
          scrolled || open ? "var(--header-border)" : "transparent",
        color: "var(--header-fg)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[4.25rem] sm:px-5 md:px-6 lg:px-8">
        <Logo priority className="min-w-0 shrink" tone="cream" />

        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
          aria-label="Principal"
        >
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm transition-colors"
              style={{ color: "var(--header-muted)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--header-fg)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--header-muted)";
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <Button
            href={headerCta.href}
            size="sm"
            variant="primary"
            className="hidden sm:inline-flex"
          >
            {headerCta.label}
          </Button>
          <button
            type="button"
            className="tap-target inline-flex items-center justify-center rounded-md border lg:hidden"
            style={{
              borderColor: "var(--header-border)",
              color: "var(--header-fg)",
            }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden className="relative block h-3.5 w-4">
              <span
                className={cn(
                  "absolute top-0 left-0 block h-0.5 w-4 origin-center bg-current transition-transform duration-300",
                  open && "top-1.5 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute top-1.5 left-0 block h-0.5 w-4 bg-current transition-opacity duration-300",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute top-3 left-0 block h-0.5 w-4 origin-center bg-current transition-transform duration-300",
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
        className="border-t lg:hidden"
        style={{
          borderColor: "var(--header-border)",
          backgroundColor: "var(--header-bg-scrolled)",
        }}
      >
        <nav
          className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-5"
          aria-label="Mobile"
        >
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-3.5 text-base font-medium"
              style={{ color: "var(--header-fg)" }}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Button
            href={headerCta.href}
            variant="primary"
            className="mt-2 w-full"
            onClick={() => setOpen(false)}
          >
            {headerCta.label}
          </Button>
        </nav>
      </div>
    </header>
  );
}
