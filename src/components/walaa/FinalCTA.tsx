import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { LeadForm } from "@/components/marketing/LeadForm";
import { CTAButton } from "./CTAButton";

export function FinalCTA() {
  return (
    <section id="cta" className="relative py-20 md:py-28" aria-label="ابدأ الآن">
      <div className="container mx-auto px-4">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-3xl p-10 md:p-16 text-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.22 0.08 270 / 0.9), oklch(0.3 0.18 264 / 0.7))",
          }}
        >
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute -top-32 start-1/2 -translate-x-1/2 h-72 w-[600px] rounded-full bg-[color:var(--primary)]/40 blur-3xl" />

          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              جاهز تخلي عملاءك يرجعون؟
            </h2>
            <p className="mt-5 text-base md:text-lg text-white/80 max-w-2xl mx-auto">
              ابدأ بإصدار أول بطاقة رقمية لمشروعك، واجعل عروضك محفوظة في هاتف العميل بدل أن تضيع في
              الرسائل والصور.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <CTAButton variant="primary" href="/register" pulse>
                ابدأ الآن
                <ArrowLeft className="h-4 w-4" />
              </CTAButton>
              <CTAButton variant="ghost" href="/login">
                تسجيل الدخول
              </CTAButton>
            </div>
            <LeadForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
