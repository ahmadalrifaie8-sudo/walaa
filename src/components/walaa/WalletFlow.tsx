import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";
import { walletFlow } from "@/lib/walaa-data";

export function WalletFlow() {
  return (
    <section className="relative py-20 md:py-28" aria-label="رحلة العميل">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="رحلة العميل"
          title="من إعلانك إلى محفظة العميل"
          subtitle="لا يحتاج العميل إلى تحميل تطبيق جديد. يفتح الرابط ويضيف البطاقة إلى المحفظة خلال ثوانٍ."
        />

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 flex flex-wrap lg:flex-nowrap items-stretch justify-center gap-3"
        >
          {walletFlow.map((s, i) => (
            <div key={s.label} className="flex items-center gap-3 grow basis-[140px]">
              <motion.div variants={fadeUp} className="flex-1 rounded-2xl glass p-4 text-center">
                <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[color:var(--primary)] to-[color:var(--cyan-accent)] text-white shadow-[var(--shadow-glow-blue)]">
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="mt-3 text-sm font-semibold text-white">{s.label}</div>
              </motion.div>
              {i < walletFlow.length - 1 && (
                <ChevronLeft className="hidden lg:block h-5 w-5 shrink-0 text-[color:var(--cyan-accent)]/70" />
              )}
            </div>
          ))}
        </motion.div>

        <p className="mt-8 text-center text-xs text-[color:var(--muted-foreground)] max-w-2xl mx-auto">
          يمكن دعم التذكير والتنبيهات حسب إعدادات الهاتف والمحفظة.
        </p>
      </div>
    </section>
  );
}
