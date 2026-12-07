import { cn } from "@/lib/utils";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <label className="block space-y-1.5" htmlFor={inputId}>
      <span className="text-sm font-medium text-foreground">{label}</span>
      <input
        id={inputId}
        className={cn(
          "h-12 w-full rounded-sm border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-verde focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25",
          error && "border-red-500 focus-visible:ring-red-500/30",
          className,
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${inputId}-error`} className="text-xs text-red-600" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
