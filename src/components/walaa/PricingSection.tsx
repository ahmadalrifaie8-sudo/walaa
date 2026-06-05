import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";
import { pricingPlans } from "@/lib/walaa-data";
import { CTAButton } from "./CTAButton";

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-20 md:py-28" aria-label="الأسعار">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="الأسعار"
          title="خطط مرنة تنمو مع مشروعك"
          subtitle="ابدأ صغيراً وتوسّع وقت ما تحتاج. اطلب عرض سعر مخصص لمشروعك."
        />

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid md:grid-cols-3 gap-5 items-stretch"
        >
          {pricingPlans.map((p) => (
            <motion.div
              key={p.name}
              variants={fadeUp}
              className={
                "relative rounded-3xl p-6 md:p-7 ring-1 transition " +
                (p.popular
                  ? "bg-gradient-to-b from-[color:var(--primary)]/20 to-transparent ring-[color:var(--cyan-accent)]/40 shadow-[var(--shadow-glow-blue)]"
                  : "glass ring-white/10")
              }
            >
              {p.popular && (
                <div className="absolute -top-3 start-1/2 -translate-x-1/2 rounded-full bg-[color:var(--gold-accent)] px-3 py-1 text-[11px] font-bold text-[color:var(--background)] flex items-center gap-1 shadow-[var(--shadow-glow-gold)]">
                  <Sparkles className="h-3 w-3" />
                  الأكثر طلباً
                </div>
              )}
              <h3 className="text-xl font-bold text-white">{p.name}</h3>
              <p className="mt-1.5 text-sm text-[color:var(--muted-foreground)]">{p.tagline}</p>

              <div className="mt-6">
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-black text-white">—</span>
                  <span className="text-sm text-[color:var(--muted-foreground)] mb-1.5">
                    سعر مخصص
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[color:var(--success)]/20 text-[color:var(--success)] ring-1 ring-[color:var(--success)]/30">
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <CTAButton
                  variant={p.popular ? "primary" : "ghost"}
                  href="/register"
                  className="w-full"
                >
                  اطلب عرض سعر
                </CTAButton>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
