import type { PortfolioItem } from "@/content/portfolio";

type PortfolioIconProps = {
  name: PortfolioItem["icon"];
  className?: string;
};

export function PortfolioIcon({ name, className }: PortfolioIconProps) {
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    className,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "systems":
      return (
        <svg {...common}>
          <rect
            x="8"
            y="12"
            width="48"
            height="34"
            rx="6"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M18 24h12M18 32h28M18 40h20"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M24 52h16"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="46" cy="24" r="3" fill="currentColor" />
        </svg>
      );
    case "sites":
      return (
        <svg {...common}>
          <rect
            x="10"
            y="14"
            width="44"
            height="36"
            rx="6"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path d="M10 24h44" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="18" cy="19" r="2" fill="currentColor" />
          <circle cx="25" cy="19" r="2" fill="currentColor" />
          <rect
            x="18"
            y="30"
            width="16"
            height="12"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M40 32h10M40 38h8"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "content":
      return (
        <svg {...common}>
          <rect
            x="12"
            y="10"
            width="28"
            height="36"
            rx="4"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M18 20h16M18 28h16M18 36h10"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M36 28 52 20v28L36 40V28Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="26" cy="52" r="2.5" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}
