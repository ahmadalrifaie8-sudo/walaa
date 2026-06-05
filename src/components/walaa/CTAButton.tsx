import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "primary" | "ghost" | "gold";
  className?: string;
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
  pulse?: boolean;
};

export function CTAButton({
  children,
  variant = "primary",
  className,
  href,
  onClick,
  ariaLabel,
  pulse,
}: Props) {
  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm md:text-base font-semibold transition-all duration-300 will-change-transform";
  const styles = {
    primary:
      "bg-[color:var(--primary)] text-white shadow-[var(--shadow-glow-blue)] hover:translate-y-[-1px] hover:shadow-[0_18px_70px_-10px_oklch(0.58_0.21_264/0.7)]",
    gold: "bg-[color:var(--gold-accent)] text-[color:var(--background)] shadow-[var(--shadow-glow-gold)] hover:translate-y-[-1px]",
    ghost: "glass text-white hover:bg-white/10",
  }[variant];

  const content = (
    <motion.span
      animate={
        pulse
          ? {
              boxShadow: [
                "0 0 0 0 oklch(0.58 0.21 264 / 0.5)",
                "0 0 0 12px oklch(0.58 0.21 264 / 0)",
              ],
            }
          : undefined
      }
      transition={pulse ? { duration: 2.4, repeat: Infinity } : undefined}
      className={cn(base, styles, className)}
      aria-label={ariaLabel}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return <a href={href}>{content}</a>;
  }
  return (
    <button type="button" onClick={onClick} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
