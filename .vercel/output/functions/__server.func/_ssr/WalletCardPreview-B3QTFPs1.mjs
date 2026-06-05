import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { Q as QrCode, d as Sparkles, T as Ticket, g as MapPin, B as Bell, e as Upload, p as Palette, G as Gift, q as Share2, C as ChartColumn, r as Stamp, s as Crown, t as Store, u as Stethoscope, v as Scissors, w as Coffee, D as Dumbbell, I as Instagram, x as Globe, y as Wallet, z as Scan, E as PartyPopper, H as Layers, J as GitBranch, h as Activity, U as Users, K as CalendarClock, N as ShieldCheck, O as Apple, V as Smartphone } from "../_libs/lucide-react.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
const cardThemes = {
  blue: {
    label: "أزرق تقني",
    gradient: "linear-gradient(135deg, #0b1d4d 0%, #1e40af 45%, #22d3ee 100%)",
    ring: "ring-[oklch(0.78_0.14_240)]",
    chip: "#22d3ee",
    text: "#ffffff"
  },
  gold: {
    label: "ذهبي فاخر",
    gradient: "linear-gradient(135deg, #1a1208 0%, #6b4a10 50%, #f6b73c 100%)",
    ring: "ring-[oklch(0.82_0.15_80)]",
    chip: "#f6b73c",
    text: "#ffffff"
  },
  purple: {
    label: "بنفسجي VIP",
    gradient: "linear-gradient(135deg, #1a0b2e 0%, #4c1d95 50%, #a855f7 100%)",
    ring: "ring-[oklch(0.7_0.2_300)]",
    chip: "#c084fc",
    text: "#ffffff"
  },
  green: {
    label: "أخضر صحي",
    gradient: "linear-gradient(135deg, #052e1c 0%, #047857 50%, #10b981 100%)",
    ring: "ring-[oklch(0.72_0.17_165)]",
    chip: "#34d399",
    text: "#ffffff"
  },
  black: {
    label: "أسود بريميوم",
    gradient: "linear-gradient(135deg, #0a0a0a 0%, #1f1f1f 50%, #3f3f3f 100%)",
    ring: "ring-white/40",
    chip: "#f6b73c",
    text: "#ffffff"
  }
};
const cardTypes = [
  { key: "coupon", label: "كوبون خصم", icon: Ticket },
  { key: "points", label: "بطاقة نقاط", icon: Sparkles },
  { key: "stamps", label: "بطاقة ختمات", icon: Stamp },
  { key: "vip", label: "عضوية VIP", icon: Crown },
  { key: "gift", label: "بطاقة هدية", icon: Gift }
];
const businessTypes = ["متجر", "عيادة", "صالون", "مطعم", "كافيه", "نادي رياضي"];
const howSteps = [
  {
    title: "أضف شعار مشروعك",
    desc: "ارفع شعار المتجر أو العيادة أو الصالون واجعل البطاقة تحمل هويتك.",
    icon: Upload
  },
  {
    title: "اختر تصميم البطاقة",
    desc: "اختر من تصاميم فاخرة: كوبون، نقاط، ختمات، عضوية VIP أو بطاقة خصم.",
    icon: Palette
  },
  { title: "أنشئ العرض", desc: "حدد المكافأة، عدد الزيارات، تاريخ الانتهاء، والفروع.", icon: Gift },
  {
    title: "شارك الرابط أو QR",
    desc: "أرسل البطاقة عبر واتساب، إنستغرام، SMS أو ضع QR في المحل.",
    icon: Share2
  },
  {
    title: "تابع النتائج",
    desc: "راقب الاستخدامات، النقاط، العملاء، والفروع من لوحة تحكم مستقلة.",
    icon: ChartColumn
  }
];
const useCases = [
  {
    title: "المتاجر",
    desc: "كوبونات خصم، بطاقات نقاط، عروض موسمية.",
    icon: Store,
    metric: "+32% عودة العملاء"
  },
  {
    title: "العيادات",
    desc: "مواعيد متابعة، عضويات، خصومات مراجعة.",
    icon: Stethoscope,
    metric: "متابعة منتظمة"
  },
  {
    title: "الصالونات",
    desc: "بطاقات زيارات، عروض VIP، باقات شهرية.",
    icon: Scissors,
    metric: "5x استخدام أسهل"
  },
  {
    title: "المطاعم والكافيهات",
    desc: "اشترِ عدد معين واحصل على هدية.",
    icon: Coffee,
    metric: "QR جاهز فوراً"
  },
  {
    title: "النوادي الرياضية",
    desc: "اشتراكات، عضويات، مكافآت حضور.",
    icon: Dumbbell,
    metric: "حضور أعلى"
  },
  {
    title: "مراكز التجميل",
    desc: "نقاط، زيارات، عروض خاصة للعملاء الدائمين.",
    icon: Sparkles,
    metric: "عملاء دائمون"
  }
];
const features = [
  { label: "إصدار بطاقات Wallet", icon: Wallet },
  { label: "كوبونات بباركود آمن", icon: QrCode },
  { label: "بطاقات نقاط وختمات", icon: Stamp },
  { label: "تصاميم متعددة حسب النشاط", icon: Palette },
  { label: "لوحة تحكم لكل مشروع", icon: Layers },
  { label: "إدارة الفروع", icon: GitBranch },
  { label: "تتبع الاستخدامات", icon: Activity },
  { label: "إحصائيات العملاء", icon: Users },
  { label: "روابط مشاركة و QR", icon: Share2 },
  { label: "صلاحية انتهاء العروض", icon: CalendarClock },
  { label: "حالات البطاقة المتعددة", icon: ShieldCheck },
  { label: "Apple Wallet وGoogle Wallet", icon: Wallet }
];
const walletFlow = [
  { label: "إعلان أو رابط", icon: Instagram },
  { label: "صفحة الهبوط", icon: Globe },
  { label: "إضافة للمحفظة", icon: Wallet },
  { label: "زيارة المحل", icon: MapPin },
  { label: "مسح من الموظف", icon: Scan },
  { label: "تحديث النقاط", icon: PartyPopper }
];
const regionalPoints = [
  "مناسب للمتاجر المحلية والبراندات الناشئة",
  "يدعم اللغة العربية واتجاه RTL",
  "مناسب للعروض الموسمية ورمضان والأعياد",
  "يصلح للشركات الصغيرة والمتوسطة",
  "يقلل الاعتماد على الكوبونات الورقية",
  "يعطي انطباعاً تقنياً فاخراً أمام العملاء"
];
const pricingPlans = [
  {
    name: "البداية",
    tagline: "للمشاريع الصغيرة التي تبدأ رحلة الولاء.",
    features: ["عدد محدود من البطاقات", "حملة واحدة", "QR للمشاركة", "تصميم أساسي"]
  },
  {
    name: "النمو",
    tagline: "الأكثر طلباً للمشاريع المتنامية.",
    popular: true,
    features: [
      "حملات متعددة",
      "بطاقات نقاط وختمات",
      "لوحة تحكم متكاملة",
      "فروع متعددة",
      "إحصائيات متقدمة"
    ]
  },
  {
    name: "الشركات",
    tagline: "للبراندات الكبيرة والسلاسل التجارية.",
    features: [
      "عدد كبير من البطاقات",
      "صلاحيات مستخدمين",
      "دعم مخصص",
      "تكاملات متقدمة",
      "تقارير تفصيلية"
    ]
  }
];
const navLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "كيف يعمل؟", href: "#how" },
  { label: "التصاميم", href: "#builder" },
  { label: "القطاعات", href: "#cases" },
  { label: "لوحة التحكم", href: "#dashboard" },
  { label: "الأسعار", href: "#pricing" }
];
const floatingHeroLabels = [
  { label: "QR", icon: QrCode },
  { label: "نقاط", icon: Sparkles },
  { label: "كوبون", icon: Ticket },
  { label: "زيارة جديدة", icon: MapPin },
  { label: "إشعار تلقائي", icon: Bell }
];
function WalletCardPreview({ theme, cardType, businessName, offer, logoUrl }) {
  const t = cardThemes[theme];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-[360px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        "aria-hidden": true,
        className: "absolute inset-0 -z-10 rounded-[36px] blur-3xl opacity-70",
        style: { background: t.gradient },
        animate: { opacity: [0.5, 0.8, 0.5] },
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -10, scale: 0.98 },
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
        className: "relative rounded-[28px] p-5 text-white shadow-[var(--shadow-premium)] ring-1 ring-white/15 overflow-hidden",
        style: { background: t.gradient, color: t.text },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": true,
              className: "pointer-events-none absolute inset-0 opacity-30",
              style: {
                background: "linear-gradient(140deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 40%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center overflow-hidden ring-1 ring-white/30", children: logoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoUrl, alt: "logo", className: "h-full w-full object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-black", children: "W" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-widest opacity-80", children: "WalaaPass" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-base font-bold", children: businessName || "Café Nova" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTypeBadge, { type: cardType })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs opacity-70", children: "العرض" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-bold leading-snug", children: offer || "اشترِ 5 واحصل على 1 مجاناً" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardBody, { type: cardType, accent: t.chip }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-end justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] opacity-80 leading-relaxed", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "صالحة حتى" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold opacity-100", children: "31 / 12 / 2026" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-lg bg-white p-1.5 ring-2 ring-white/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-full w-full text-black", strokeWidth: 1.2 }) })
          ] })
        ]
      },
      theme + cardType
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-2 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 rounded-xl bg-black px-3 py-2.5 text-[11px] font-medium text-white ring-1 ring-white/15", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Apple, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight text-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "opacity-70 text-[9px]", children: "Add to" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Apple Wallet" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[11px] font-medium text-black ring-1 ring-black/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight text-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "opacity-70 text-[9px]", children: "Add to" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Google Wallet" })
        ] })
      ] })
    ] })
  ] });
}
function CardTypeBadge({ type }) {
  const map = {
    coupon: { label: "كوبون", Icon: Ticket },
    points: { label: "نقاط", Icon: Sparkles },
    stamps: { label: "ختمات", Icon: Stamp },
    vip: { label: "VIP", Icon: Crown },
    gift: { label: "هدية", Icon: Gift }
  };
  const { label, Icon } = map[type];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-[11px] font-semibold ring-1 ring-white/25", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" }),
    label
  ] });
}
function CardBody({ type, accent }) {
  if (type === "points") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[11px] opacity-80", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "التقدم" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "3 / 5 نقاط" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 h-2 w-full rounded-full bg-white/15 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { width: 0 },
          animate: { width: "60%" },
          transition: { duration: 1, ease: "easeOut" },
          className: "h-full rounded-full",
          style: { background: accent }
        }
      ) })
    ] });
  }
  if (type === "stamps") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-8 w-8 rounded-full flex items-center justify-center text-[10px] font-bold ring-1 " + (i < 3 ? "ring-white/40" : "ring-white/15"),
        style: { background: i < 3 ? accent : "rgba(255,255,255,0.08)" },
        children: i < 3 ? "✓" : i + 1
      },
      i
    )) });
  }
  if (type === "vip") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-xl bg-white/10 backdrop-blur px-3 py-2 ring-1 ring-white/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs opacity-80", children: "المستوى" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-4 w-4", style: { color: accent } }),
        "ذهبي • Gold"
      ] })
    ] });
  }
  if (type === "gift") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-xl bg-white/10 backdrop-blur px-3 py-2 ring-1 ring-white/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs opacity-80", children: "قيمة الهدية" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-bold", style: { color: accent }, children: "50,000 د.ع" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-xl bg-white/10 backdrop-blur px-3 py-2 ring-1 ring-white/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs opacity-80", children: "رمز الكوبون" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-bold tracking-widest", children: "WLP-2025" })
  ] });
}
export {
  WalletCardPreview as W,
  cardThemes as a,
  businessTypes as b,
  cardTypes as c,
  features as d,
  floatingHeroLabels as f,
  howSteps as h,
  navLinks as n,
  pricingPlans as p,
  regionalPoints as r,
  useCases as u,
  walletFlow as w
};
