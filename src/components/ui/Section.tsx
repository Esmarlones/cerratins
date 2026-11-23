import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  ariaLabelledBy?: string;
  fullBleed?: boolean;
};

export function Section({
  id,
  children,
  className,
  containerClassName,
  ariaLabelledBy,
  fullBleed = false,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn("scroll-mt-28", fullBleed ? "py-0" : "section-pad", className)}
    >
      {fullBleed ? (
        children
      ) : (
        <Container className={containerClassName}>{children}</Container>
      )}
    </section>
  );
}
