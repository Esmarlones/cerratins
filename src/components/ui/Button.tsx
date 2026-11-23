import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-primary text-primary-foreground shadow-glow hover:brightness-110 active:scale-[0.98]",
  secondary:
    "bg-secondary text-secondary-foreground hover:brightness-110 active:scale-[0.98]",
  outline:
    "border border-border/80 bg-transparent text-foreground hover:border-ouro/60 hover:bg-ouro/5 active:scale-[0.98]",
  ghost: "bg-transparent text-foreground hover:bg-muted/60",
  accent:
    "bg-gradient-to-r from-ouro via-ember to-terracota text-carvao shadow-glow hover:brightness-110 active:scale-[0.98]",
} as const;

const sizes = {
  sm: "h-10 min-h-10 px-4 text-sm",
  md: "h-11 min-h-11 px-5 text-sm sm:h-12 sm:px-6",
  lg: "h-12 min-h-12 px-6 text-[15px] sm:h-14 sm:px-8 sm:text-base",
} as const;

type ButtonBaseProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = ButtonBaseProps & {
  href: string;
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-[transform,filter,background-color,box-shadow,border-color] duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

  if ("href" in props && props.href) {
    const { href, external, ...rest } = props;
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
