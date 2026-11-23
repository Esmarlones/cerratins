import type { Service } from "@/content/services";

type ServiceIconProps = {
  name: Service["icon"];
};

export function ServiceIcon({ name }: ServiceIconProps) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "systems":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M8 20h8M7 9h4M7 13h10" />
        </svg>
      );
    case "automation":
      return (
        <svg {...common}>
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
          <circle cx="12" cy="12" r="3" />
          <path d="M7.5 7.5 5.5 5.5M18.5 5.5 16.5 7.5M16.5 16.5l2 2M5.5 18.5l2-2" />
        </svg>
      );
    case "ai":
      return (
        <svg {...common}>
          <path d="M12 3v3" />
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M9 17v2M15 17v2M10 11h.01M14 11h.01M10 14h4" />
        </svg>
      );
    case "sites":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 9h18M8 5v4" />
        </svg>
      );
    case "content":
      return (
        <svg {...common}>
          <path d="M4 7a2 2 0 0 1 2-2h8l6 6v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
          <path d="M14 5v4h4M8 13h8M8 17h5" />
        </svg>
      );
    case "courses":
      return (
        <svg {...common}>
          <path d="M3 7 12 3l9 4-9 4-9-4Z" />
          <path d="M21 10v6M6 12.5V17c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
        </svg>
      );
    default:
      return null;
  }
}
