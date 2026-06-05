import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <motion.div
        className="absolute -top-32 -start-32 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: "oklch(0.58 0.21 264 / 0.55)" }}
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 end-[-80px] h-[360px] w-[360px] rounded-full blur-[120px]"
        style={{ background: "oklch(0.82 0.14 200 / 0.45)" }}
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-120px] start-1/3 h-[420px] w-[420px] rounded-full blur-[140px]"
        style={{ background: "oklch(0.82 0.15 80 / 0.3)" }}
        animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[color:var(--background)]" />
    </div>
  );
}
