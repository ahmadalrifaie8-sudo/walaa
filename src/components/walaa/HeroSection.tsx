import { motion } from "framer-motion";
import { ArrowLeft, PlayCircle } from "lucide-react";
import { AnimatedBackground } from "./AnimatedBackground";
import { WalletCardPreview } from "./WalletCardPreview";
import { CTAButton } from "./CTAButton";
import { fadeUp, stagger } from "@/lib/motion";
import { floatingHeroLabels } from "@/lib/walaa-data";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32"
      aria-label="مقدمة WalaaPass"
    >
      <AnimatedBackground />

      <div className="container relative mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text */}
          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            animate="show"
            className="text-center lg:text-start"
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-[color:var(--cyan-accent)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--cyan-accent)] animate-pulse" />
              منصة الولاء الرقمية للعراق والخليج
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="mt-5 text-4xl md:text-6xl lg:text-7xl font-black leading-[1.15] tracking-tight text-white"
            >
              خلّي عرضك يبقى في
              <br />
              <span className="text-gradient-brand">محفظة عميلك</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-base md:text-lg text-[color:var(--muted-foreground)] leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              ولاء باس نظام ذكي لإنشاء الكوبونات وبطاقات الولاء والعضويات الرقمية داخل Apple Wallet{" "}
              و Google Wallet، مصمم للمتاجر والعيادات والصالونات والمطاعم في العراق ودول الخليج.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col sm:flex-row items-center gap-3 lg:justify-start justify-center"
            >
              <CTAButton variant="primary" href="/register" pulse>
                ابدأ بإصدار أول بطاقة
                <ArrowLeft className="h-4 w-4" />
              </CTAButton>
              <CTAButton variant="ghost" href="#how">
                <PlayCircle className="h-4 w-4" />
                شاهد كيف يعمل
              </CTAButton>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex items-center gap-6 justify-center lg:justify-start text-xs text-[color:var(--muted-foreground)]"
            >
              <div>
                <div className="text-2xl font-bold text-white">1,200+</div>
                <div>بطاقة فعّالة</div>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <div className="text-2xl font-bold text-white">+32%</div>
                <div>عودة العملاء</div>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <div className="text-2xl font-bold text-white">RTL</div>
                <div>عربية بالكامل</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Phone mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative mx-auto w-[300px] md:w-[340px] rounded-[44px] border border-white/10 bg-black/60 p-3 shadow-[var(--shadow-premium)] backdrop-blur-xl"
            >
              <div className="rounded-[34px] bg-gradient-to-b from-[#0a1330] to-[#050816] p-4">
                <div className="mx-auto mb-3 h-1 w-16 rounded-full bg-white/15" />
                <WalletCardPreview
                  theme="blue"
                  cardType="points"
                  businessName="Café Nova"
                  offer="اشترِ 5 واحصل على 1 مجاناً"
                />
              </div>
            </motion.div>

            {/* Floating labels */}
            {floatingHeroLabels.map((lab, i) => {
              const positions = [
                "top-4 -start-6",
                "top-1/3 -end-4",
                "bottom-24 -start-8",
                "bottom-10 -end-2",
                "top-1/2 -start-12",
              ];
              return (
                <motion.div
                  key={lab.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                  transition={{
                    opacity: { delay: 0.6 + i * 0.15, duration: 0.5 },
                    scale: { delay: 0.6 + i * 0.15, duration: 0.5 },
                    y: {
                      delay: 0.6 + i * 0.15,
                      duration: 4 + i,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className={`absolute ${positions[i]} hidden md:flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs text-white shadow-[var(--shadow-glow-blue)]`}
                >
                  <lab.icon className="h-3.5 w-3.5 text-[color:var(--cyan-accent)]" />
                  {lab.label}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
