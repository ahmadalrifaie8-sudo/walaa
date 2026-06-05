import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";
import { howSteps } from "@/lib/walaa-data";
import { GlassCard } from "./GlassCard";

export function HowItWorks() {
  return (
    <section id="how" className="relative py-20 md:py-28" aria-label="كيف يعمل">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="كيف يعمل؟"
          title="خمس خطوات بسيطة من الفكرة إلى أول بطاقة"
          subtitle="من رفع الشعار وحتى متابعة الاستخدامات، كل شيء داخل لوحة تحكم واحدة."
        />

        <div className="relative mt-14">
          <div className="absolute top-12 right-0 left-0 hidden lg:block h-px bg-gradient-to-l from-transparent via-white/15 to-transparent" />

          <motion.ol
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5"
          >
            {howSteps.map((s, i) => (
              <motion.li key={s.title} variants={fadeUp}>
                <GlassCard className="p-6 h-full">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[color:var(--primary)] to-[color:var(--cyan-accent)] text-white shadow-[var(--shadow-glow-blue)]">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-2xl font-black text-white/15">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                    {s.desc}
                  </p>
                </GlassCard>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
