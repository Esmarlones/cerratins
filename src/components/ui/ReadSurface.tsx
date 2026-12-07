import { cn } from "@/lib/utils";

type ReadSurfaceProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "li" | "section";
};

/**
 * Superfície de leitura: painel semitransparente + blur.
 * Contraste garantido pelos tokens de fase (--panel / --foreground), não pelo céu.
 */
export function ReadSurface({
  children,
  className,
  as: Tag = "div",
}: ReadSurfaceProps) {
  return (
    <Tag className={cn("read-surface", className)}>{children}</Tag>
  );
}
