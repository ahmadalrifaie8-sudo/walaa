import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/walaa-data";
import { WALAA_LOGO_URL } from "@/lib/brand";
import { CTAButton } from "./CTAButton";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn("fixed inset-x-0 top-0 z-50 transition-all", scrolled ? "py-2" : "py-4")}
    >
      <div className="container mx-auto px-4">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl border border-white/10 px-4 md:px-6 py-2.5 transition-all backdrop-blur-xl",
            scrolled
              ? "bg-[color:var(--background)]/80 shadow-[var(--shadow-premium)]"
              : "bg-white/5",
          )}
        >
          <a href="#home" className="flex items-center gap-2.5">
            <img src={WALAA_LOGO_URL} alt="WalaaPass" className="h-9 w-9 object-contain" />
            <div className="leading-tight">
              <div className="text-sm font-extrabold text-white">ولاء باس</div>
              <div className="text-[10px] uppercase tracking-widest text-[color:var(--muted-foreground)]">
                WalaaPass
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm text-[color:var(--muted-foreground)] hover:text-white hover:bg-white/5 transition"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <CTAButton variant="ghost" href="/#builder">
              شاهد العرض
            </CTAButton>
            <CTAButton variant="primary" href="/register">
              جرّب النظام
            </CTAButton>
          </div>

          <button
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg glass text-white"
            onClick={() => setOpen((o) => !o)}
            aria-label="القائمة"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden mt-2 rounded-2xl glass p-4"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-white hover:bg-white/10"
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <CTAButton variant="ghost" href="/#builder">
                  العرض
                </CTAButton>
                <CTAButton variant="primary" href="/register">
                  جرّب النظام
                </CTAButton>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
