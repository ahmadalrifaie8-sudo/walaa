import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";
import { useCases } from "@/lib/walaa-data";
import { GlassCard } from "./GlassCard";

export function BusinessUseCases() {
  return (
    <section id="cases" className="relative py-20 md:py-28" aria-label="القطاعات">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="القطاعات"
          title="مصمم لكل مشروع يريد عودة عملائه"
          subtitle="من المتاجر الصغيرة إلى السلاسل التجارية، اختر ما يناسب نشاطك."
        />

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {useCases.map((c) => (
            <motion.div
              key={c.title}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <GlassCard className="p-6 h-full">
                <div className="flex items-start justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[color:var(--primary)]/30 to-[color:var(--cyan-accent)]/20 text-[color:var(--cyan-accent)] ring-1 ring-white/10">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-[color:var(--gold-accent)]/15 px-2.5 py-1 text-[11px] font-semibold text-[color:var(--gold-accent)] ring-1 ring-[color:var(--gold-accent)]/30">
                    {c.metric}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                  {c.desc}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
