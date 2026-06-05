import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";
import { regionalPoints } from "@/lib/walaa-data";

export function RegionalTrustSection() {
  return (
    <section className="relative py-20 md:py-28" aria-label="السوق المحلي">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="المنطقة"
          title="مبني بعقلية السوق العراقي والخليجي"
          subtitle="من البصرة إلى دبي، من المتجر الصغير إلى السلسلة الكبرى."
        />

        <div className="mt-14 grid lg:grid-cols-5 gap-8 items-center">
          {/* Abstract region visual */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="lg:col-span-2 relative aspect-square max-w-md mx-auto"
          >
            <div className="absolute inset-0 rounded-full bg-[color:var(--primary)]/20 blur-3xl" />
            <svg viewBox="0 0 400 400" className="relative w-full h-full">
              <defs>
                <radialGradient id="rg" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="200" cy="200" r="180" fill="url(#rg)" />
              {[40, 80, 120, 160].map((r) => (
                <circle
                  key={r}
                  cx="200"
                  cy="200"
                  r={r}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeDasharray="3 4"
                />
              ))}
              {[
                { x: 200, y: 130, label: "بغداد" },
                { x: 130, y: 200, label: "أربيل" },
                { x: 230, y: 240, label: "الرياض" },
                { x: 280, y: 200, label: "دبي" },
                { x: 170, y: 280, label: "الكويت" },
                { x: 270, y: 290, label: "الدوحة" },
              ].map((p) => (
                <g key={p.label}>
                  <circle cx={p.x} cy={p.y} r="5" fill="#22d3ee" />
                  <circle cx={p.x} cy={p.y} r="10" fill="#22d3ee" opacity="0.25">
                    <animate attributeName="r" values="6;14;6" dur="3s" repeatCount="indefinite" />
                    <animate
                      attributeName="opacity"
                      values="0.4;0;0.4"
                      dur="3s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <text
                    x={p.x}
                    y={p.y - 12}
                    textAnchor="middle"
                    className="fill-white text-[10px]"
                    style={{ fontFamily: "var(--font-arabic)" }}
                  >
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          </motion.div>

          <motion.ul
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="lg:col-span-3 grid sm:grid-cols-2 gap-3"
          >
            {regionalPoints.map((p) => (
              <motion.li
                key={p}
                variants={fadeUp}
                className="flex items-start gap-3 rounded-xl glass p-4"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[color:var(--success)]/20 text-[color:var(--success)] ring-1 ring-[color:var(--success)]/40">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm text-white">{p}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
