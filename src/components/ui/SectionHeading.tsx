import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
  titleId?: string;
  large?: boolean;
  /** Envolve em painel de leitura (padrão na jornada) */
  surface?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  titleId,
  large = false,
  surface = true,
}: SectionHeadingProps) {
  const inner = (
    <>
      {eyebrow ? (
        <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-nevoa uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={titleId}
        className={cn(
          "font-display font-bold tracking-tight text-balance text-foreground",
          large
            ? "text-section"
            : "text-[1.85rem] leading-tight sm:text-4xl md:text-[2.75rem]",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-nevoa sm:text-lg">
          {lead}
        </p>
      ) : null}
    </>
  );

  return (
    <div
      className={cn(
        "mb-12 max-w-3xl sm:mb-14 md:mb-16",
        align === "center" && "mx-auto text-center",
        surface && "read-block",
        className,
      )}
    >
      {inner}
    </div>
  );
}
