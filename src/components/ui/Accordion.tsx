"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

type AccordionItem = {
  id: string;
  question: string;
  answer: string;
};

type AccordionProps = {
  items: AccordionItem[];
  className?: string;
};

export function Accordion({ items, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;

        return (
          <div
            key={item.id}
            className={cn(
              "overflow-hidden rounded-2xl border transition-colors",
              isOpen
                ? "border-ouro/40 bg-background shadow-glow"
                : "border-border bg-background/60",
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                className="flex w-full items-start justify-between gap-3 px-4 py-4 text-left text-[15px] leading-snug font-medium transition-colors hover:bg-muted/30 focus-visible:bg-muted/30 sm:items-center sm:gap-4 sm:px-5 sm:text-base"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="min-w-0">{item.question}</span>
                <span
                  aria-hidden
                  className={cn(
                    "tap-target mt-0.5 flex shrink-0 items-center justify-center rounded-full border border-border text-ouro transition-transform duration-300 sm:mt-0",
                    isOpen && "rotate-45 border-ouro/50",
                  )}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-4 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-5"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
