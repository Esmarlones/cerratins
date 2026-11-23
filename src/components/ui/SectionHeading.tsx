import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
  titleId?: string;
  large?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  titleId,
  large = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 max-w-3xl sm:mb-12 md:mb-14",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-cerrado uppercase sm:mb-4 sm:gap-3 sm:text-[11px] sm:tracking-[0.28em]">
          <span
            aria-hidden
            className="h-px w-6 bg-gradient-to-r from-folha via-ouro to-terracota sm:w-8"
          />
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={titleId}
        className={cn(
          "font-display font-semibold tracking-tight text-balance",
          large ? "text-section" : "text-[1.75rem] leading-tight sm:text-4xl md:text-[2.75rem]",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
