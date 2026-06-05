import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Upload, Wand2 } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { WalletCardPreview } from "./WalletCardPreview";
import {
  businessTypes,
  cardThemes,
  cardTypes,
  type CardType,
  type ThemeKey,
} from "@/lib/walaa-data";
import { CTAButton } from "./CTAButton";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function CardBuilderDemo() {
  const [businessType, setBusinessType] = useState<string>("كافيه");
  const [cardType, setCardType] = useState<CardType>("points");
  const [theme, setTheme] = useState<ThemeKey>("blue");
  const [offer, setOffer] = useState("اشترِ 5 واحصل على 1 مجاناً");
  const [businessName, setBusinessName] = useState("Café Nova");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <section id="builder" className="relative py-20 md:py-28" aria-label="منشئ البطاقات">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="منشئ البطاقات"
          title="صمّم بطاقة مشروعك خلال دقائق"
          subtitle="جرّب التحكم بالتصميم ونوع البطاقة والعرض، وشاهد كيف ستظهر داخل محفظة عميلك."
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid lg:grid-cols-2 gap-8 lg:gap-10 items-start"
        >
          {/* Preview first on mobile */}
          <div className="order-1 lg:order-2 sticky top-28">
            <WalletCardPreview
              theme={theme}
              cardType={cardType}
              businessName={businessName}
              offer={offer}
              logoUrl={logoUrl}
            />
          </div>

          {/* Controls */}
          <div className="order-2 lg:order-1 rounded-3xl glass p-6 md:p-8 space-y-6">
            {/* Logo upload */}
            <div>
              <Label>شعار المشروع</Label>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="mt-2 w-full flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/15 bg-white/5 px-4 py-3 text-start hover:border-[color:var(--cyan-accent)]/50 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden">
                    {logoUrl ? (
                      <img src={logoUrl} alt="logo" className="h-full w-full object-cover" />
                    ) : (
                      <Upload className="h-4 w-4 text-white" />
                    )}
                  </div>
                  <div className="text-sm text-white">
                    {logoUrl ? "تم رفع الشعار" : "ضع شعار مشروعك"}
                    <div className="text-xs text-[color:var(--muted-foreground)]">
                      PNG / JPG / SVG
                    </div>
                  </div>
                </div>
                <span className="text-xs text-[color:var(--cyan-accent)]">تصفّح</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setLogoUrl(URL.createObjectURL(f));
                }}
              />
            </div>

            {/* Business name */}
            <div>
              <Label>اسم المشروع</Label>
              <input
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[color:var(--cyan-accent)]/50"
                placeholder="اسم المتجر أو العيادة"
              />
            </div>

            {/* Business type */}
            <div>
              <Label>نوع المشروع</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {businessTypes.map((b) => (
                  <Pill key={b} active={businessType === b} onClick={() => setBusinessType(b)}>
                    {b}
                  </Pill>
                ))}
              </div>
            </div>

            {/* Card type */}
            <div>
              <Label>نوع البطاقة</Label>
              <div className="mt-2 grid grid-cols-2 md:grid-cols-5 gap-2">
                {cardTypes.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setCardType(c.key)}
                    className={
                      "flex flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-3 text-xs transition " +
                      (cardType === c.key
                        ? "border-[color:var(--cyan-accent)] bg-[color:var(--primary)]/15 text-white shadow-[var(--shadow-glow-blue)]"
                        : "border-white/10 bg-white/5 text-[color:var(--muted-foreground)] hover:text-white")
                    }
                  >
                    <c.icon className="h-4 w-4" />
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme */}
            <div>
              <Label>الثيم اللوني</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {(Object.keys(cardThemes) as ThemeKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setTheme(k)}
                    className={
                      "group flex items-center gap-2 rounded-xl border px-3 py-2 text-xs transition " +
                      (theme === k ? "border-white/40" : "border-white/10 hover:border-white/25")
                    }
                  >
                    <span
                      className="h-5 w-8 rounded-md ring-1 ring-white/20"
                      style={{ background: cardThemes[k].gradient }}
                    />
                    <span
                      className={
                        theme === k
                          ? "text-white"
                          : "text-[color:var(--muted-foreground)] group-hover:text-white"
                      }
                    >
                      {cardThemes[k].label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Offer */}
            <div>
              <Label>نص العرض</Label>
              <textarea
                value={offer}
                onChange={(e) => setOffer(e.target.value)}
                rows={2}
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[color:var(--cyan-accent)]/50 resize-none"
                placeholder="اكتب العرض هنا"
              />
            </div>

            <div className="pt-2">
              <CTAButton variant="primary" href="/app/campaigns/new">
                <Wand2 className="h-4 w-4" />
                إصدار البطاقة
              </CTAButton>
              <p className="mt-3 text-xs text-[color:var(--muted-foreground)]">
                نشاط مختار: <span className="text-white">{businessType}</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-xs font-semibold uppercase tracking-wider text-[color:var(--cyan-accent)]">
      {children}
    </label>
  );
}

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "rounded-full px-4 py-1.5 text-sm transition border " +
        (active
          ? "bg-[color:var(--primary)] text-white border-[color:var(--primary)] shadow-[var(--shadow-glow-blue)]"
          : "bg-white/5 text-[color:var(--muted-foreground)] border-white/10 hover:text-white")
      }
    >
      {children}
    </button>
  );
}
