import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function GlassCard({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative rounded-2xl glass shadow-[var(--shadow-premium)] overflow-hidden",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
