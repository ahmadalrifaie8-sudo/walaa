import { motion, AnimatePresence } from "framer-motion";
import {
  QrCode,
  Apple,
  Smartphone,
  Stamp as StampIcon,
  Crown,
  Gift,
  Ticket,
  Sparkles,
} from "lucide-react";
import { cardThemes, type CardType, type ThemeKey } from "@/lib/walaa-data";

type Props = {
  theme: ThemeKey;
  cardType: CardType;
  businessName: string;
  offer: string;
  logoUrl?: string | null;
};

export function WalletCardPreview({ theme, cardType, businessName, offer, logoUrl }: Props) {
  const t = cardThemes[theme];

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      {/* Glow */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10 rounded-[36px] blur-3xl opacity-70"
        style={{ background: t.gradient }}
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={theme + cardType}
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[28px] p-5 text-white shadow-[var(--shadow-premium)] ring-1 ring-white/15 overflow-hidden"
          style={{ background: t.gradient, color: t.text }}
        >
          {/* Sheen */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              background:
                "linear-gradient(140deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 40%)",
            }}
          />

          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center overflow-hidden ring-1 ring-white/30">
                {logoUrl ? (
                  <img src={logoUrl} alt="logo" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-sm font-black">W</span>
                )}
              </div>
              <div className="leading-tight">
                <div className="text-[11px] uppercase tracking-widest opacity-80">WalaaPass</div>
                <div className="text-base font-bold">{businessName || "Café Nova"}</div>
              </div>
            </div>
            <CardTypeBadge type={cardType} />
          </div>

          {/* Body — varies by type */}
          <div className="mt-5">
            <div className="text-xs opacity-70">العرض</div>
            <div className="text-lg font-bold leading-snug">
              {offer || "اشترِ 5 واحصل على 1 مجاناً"}
            </div>
          </div>

          <div className="mt-4">
            <CardBody type={cardType} accent={t.chip} />
          </div>

          {/* QR + meta */}
          <div className="mt-5 flex items-end justify-between gap-3">
            <div className="text-[11px] opacity-80 leading-relaxed">
              <div>صالحة حتى</div>
              <div className="font-semibold opacity-100">31 / 12 / 2026</div>
            </div>
            <div className="h-16 w-16 rounded-lg bg-white p-1.5 ring-2 ring-white/40">
              <QrCode className="h-full w-full text-black" strokeWidth={1.2} />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Wallet buttons */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="flex items-center justify-center gap-2 rounded-xl bg-black px-3 py-2.5 text-[11px] font-medium text-white ring-1 ring-white/15">
          <Apple className="h-4 w-4" />
          <div className="leading-tight text-start">
            <div className="opacity-70 text-[9px]">Add to</div>
            <div>Apple Wallet</div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[11px] font-medium text-black ring-1 ring-black/10">
          <Smartphone className="h-4 w-4" />
          <div className="leading-tight text-start">
            <div className="opacity-70 text-[9px]">Add to</div>
            <div>Google Wallet</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardTypeBadge({ type }: { type: CardType }) {
  const map: Record<CardType, { label: string; Icon: typeof Ticket }> = {
    coupon: { label: "كوبون", Icon: Ticket },
    points: { label: "نقاط", Icon: Sparkles },
    stamps: { label: "ختمات", Icon: StampIcon },
    vip: { label: "VIP", Icon: Crown },
    gift: { label: "هدية", Icon: Gift },
  };
  const { label, Icon } = map[type];
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-[11px] font-semibold ring-1 ring-white/25">
      <Icon className="h-3.5 w-3.5" />
      {label}
    </div>
  );
}

function CardBody({ type, accent }: { type: CardType; accent: string }) {
  if (type === "points") {
    return (
      <div>
        <div className="flex items-center justify-between text-[11px] opacity-80">
          <span>التقدم</span>
          <span>3 / 5 نقاط</span>
        </div>
        <div className="mt-1.5 h-2 w-full rounded-full bg-white/15 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "60%" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ background: accent }}
          />
        </div>
      </div>
    );
  }
  if (type === "stamps") {
    return (
      <div className="flex items-center justify-between">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={
              "h-8 w-8 rounded-full flex items-center justify-center text-[10px] font-bold ring-1 " +
              (i < 3 ? "ring-white/40" : "ring-white/15")
            }
            style={{ background: i < 3 ? accent : "rgba(255,255,255,0.08)" }}
          >
            {i < 3 ? "✓" : i + 1}
          </div>
        ))}
      </div>
    );
  }
  if (type === "vip") {
    return (
      <div className="flex items-center justify-between rounded-xl bg-white/10 backdrop-blur px-3 py-2 ring-1 ring-white/20">
        <span className="text-xs opacity-80">المستوى</span>
        <span className="text-sm font-bold flex items-center gap-1.5">
          <Crown className="h-4 w-4" style={{ color: accent }} />
          ذهبي • Gold
        </span>
      </div>
    );
  }
  if (type === "gift") {
    return (
      <div className="flex items-center justify-between rounded-xl bg-white/10 backdrop-blur px-3 py-2 ring-1 ring-white/20">
        <span className="text-xs opacity-80">قيمة الهدية</span>
        <span className="text-base font-bold" style={{ color: accent }}>
          50,000 د.ع
        </span>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/10 backdrop-blur px-3 py-2 ring-1 ring-white/20">
      <span className="text-xs opacity-80">رمز الكوبون</span>
      <span className="font-mono text-sm font-bold tracking-widest">WLP-2025</span>
    </div>
  );
}
