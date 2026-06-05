import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";
import { features } from "@/lib/walaa-data";

export function FeatureGrid() {
  return (
    <section className="relative py-20 md:py-28" aria-label="المميزات">
      <div className="container mx-auto px-4">
        <SectionHeader eyebrow="المميزات" title="كل ما تحتاجه لبناء برنامج ولاء احترافي" />

        <motion.div
          variants={stagger(0.04)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
        >
          {features.map((f) => (
            <motion.div
              key={f.label}
              variants={fadeUp}
              whileHover={{ y: -3 }}
              className="rounded-xl glass p-4 md:p-5 flex items-center gap-3"
            >
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[color:var(--primary)]/15 text-[color:var(--cyan-accent)] ring-1 ring-white/10">
                <f.icon className="h-5 w-5" />
              </div>
              <div className="text-sm font-semibold text-white">{f.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
