import { motion } from "framer-motion";
import { FileX2, Repeat2, BarChartHorizontal, Sparkles } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";
import { GlassCard } from "./GlassCard";

const items = [
  { icon: FileX2, title: "العروض تضيع", desc: "العميل قد ينسى الكوبون أو لا يحتفظ بالصورة." },
  {
    icon: Repeat2,
    title: "لا توجد عودة منظمة",
    desc: "بدون نظام ولاء، كل زيارة تنتهي بدون متابعة.",
  },
  {
    icon: BarChartHorizontal,
    title: "لا توجد بيانات واضحة",
    desc: "صاحب المشروع لا يعرف من استخدم العرض ومن عاد.",
  },
];

export function ProblemSection() {
  return (
    <section className="relative py-20 md:py-28" aria-label="المشكلة">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="المشكلة"
          title="الكوبون الورقي يُنسى… لكن البطاقة داخل الهاتف تبقى"
        />

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid md:grid-cols-3 gap-5"
        >
          {items.map((it) => (
            <motion.div key={it.title} variants={fadeUp}>
              <GlassCard className="p-7 h-full">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--primary)]/15 text-[color:var(--cyan-accent)] ring-1 ring-white/10">
                  <it.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                  {it.desc}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-10 mx-auto max-w-3xl rounded-2xl glass p-5 md:p-6 flex items-center gap-4 text-center md:text-start"
        >
          <div className="hidden md:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[color:var(--gold-accent)]/20 text-[color:var(--gold-accent)] ring-1 ring-white/10">
            <Sparkles className="h-5 w-5" />
          </div>
          <p className="text-base md:text-lg text-white">
            <span className="font-bold text-[color:var(--gold-accent)]">ولاء باس</span> يحوّل العرض
            من ورقة مؤقتة إلى علاقة مستمرة مع العميل.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
