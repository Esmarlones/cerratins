import { cn } from "@/lib/utils";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

export function Textarea({ label, error, className, id, ...props }: TextareaProps) {
  const inputId = id ?? props.name;

  return (
    <label className="block space-y-1.5" htmlFor={inputId}>
      <span className="text-sm font-medium text-foreground">{label}</span>
      <textarea
        id={inputId}
        className={cn(
          "min-h-36 w-full resize-y rounded-2xl border border-border bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-ouro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
          error && "border-terracota focus-visible:ring-terracota/40",
          className,
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${inputId}-error`} className="text-xs text-terracota" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
