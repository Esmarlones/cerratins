"use client";

import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "article";
  /** emerge = sobe do capim; glow = acende com o fio */
  variant?: "emerge" | "glow";
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 36,
  as = "div",
  variant = "emerge",
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];

  const initial =
    reduceMotion
      ? false
      : variant === "glow"
        ? { opacity: 0.2, y: 12 }
        : { opacity: 0, y };

  const animate =
    reduceMotion
      ? undefined
      : variant === "glow"
        ? { opacity: 1, y: 0 }
        : { opacity: 1, y: 0 };

  return (
    <Tag
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{
        duration: variant === "glow" ? 0.7 : 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </Tag>
  );
}
