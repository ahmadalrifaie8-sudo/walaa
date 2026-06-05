import {
  Store,
  Stethoscope,
  Scissors,
  Coffee,
  Dumbbell,
  Sparkles,
  Upload,
  Palette,
  Gift,
  Share2,
  BarChart3,
  Wallet,
  QrCode,
  Stamp,
  Crown,
  Ticket,
  MapPin,
  Users,
  Bell,
  ShieldCheck,
  CalendarClock,
  GitBranch,
  Layers,
  Activity,
  Instagram,
  Globe,
  Scan,
  PartyPopper,
  type LucideIcon,
} from "lucide-react";

export type CardType = "coupon" | "points" | "stamps" | "vip" | "gift";
export type ThemeKey = "blue" | "gold" | "purple" | "green" | "black";

export const cardThemes: Record<
  ThemeKey,
  { label: string; gradient: string; ring: string; chip: string; text: string }
> = {
  blue: {
    label: "أزرق تقني",
    gradient: "linear-gradient(135deg, #0b1d4d 0%, #1e40af 45%, #22d3ee 100%)",
    ring: "ring-[oklch(0.78_0.14_240)]",
    chip: "#22d3ee",
    text: "#ffffff",
  },
  gold: {
    label: "ذهبي فاخر",
    gradient: "linear-gradient(135deg, #1a1208 0%, #6b4a10 50%, #f6b73c 100%)",
    ring: "ring-[oklch(0.82_0.15_80)]",
    chip: "#f6b73c",
    text: "#ffffff",
  },
  purple: {
    label: "بنفسجي VIP",
    gradient: "linear-gradient(135deg, #1a0b2e 0%, #4c1d95 50%, #a855f7 100%)",
    ring: "ring-[oklch(0.7_0.2_300)]",
    chip: "#c084fc",
    text: "#ffffff",
  },
  green: {
    label: "أخضر صحي",
    gradient: "linear-gradient(135deg, #052e1c 0%, #047857 50%, #10b981 100%)",
    ring: "ring-[oklch(0.72_0.17_165)]",
    chip: "#34d399",
    text: "#ffffff",
  },
  black: {
    label: "أسود بريميوم",
    gradient: "linear-gradient(135deg, #0a0a0a 0%, #1f1f1f 50%, #3f3f3f 100%)",
    ring: "ring-white/40",
    chip: "#f6b73c",
    text: "#ffffff",
  },
};

export const cardTypes: { key: CardType; label: string; icon: LucideIcon }[] = [
  { key: "coupon", label: "كوبون خصم", icon: Ticket },
  { key: "points", label: "بطاقة نقاط", icon: Sparkles },
  { key: "stamps", label: "بطاقة ختمات", icon: Stamp },
  { key: "vip", label: "عضوية VIP", icon: Crown },
  { key: "gift", label: "بطاقة هدية", icon: Gift },
];

export const businessTypes = ["متجر", "عيادة", "صالون", "مطعم", "كافيه", "نادي رياضي"] as const;

export const howSteps: { title: string; desc: string; icon: LucideIcon }[] = [
  {
    title: "أضف شعار مشروعك",
    desc: "ارفع شعار المتجر أو العيادة أو الصالون واجعل البطاقة تحمل هويتك.",
    icon: Upload,
  },
  {
    title: "اختر تصميم البطاقة",
    desc: "اختر من تصاميم فاخرة: كوبون، نقاط، ختمات، عضوية VIP أو بطاقة خصم.",
    icon: Palette,
  },
  { title: "أنشئ العرض", desc: "حدد المكافأة، عدد الزيارات، تاريخ الانتهاء، والفروع.", icon: Gift },
  {
    title: "شارك الرابط أو QR",
    desc: "أرسل البطاقة عبر واتساب، إنستغرام، SMS أو ضع QR في المحل.",
    icon: Share2,
  },
  {
    title: "تابع النتائج",
    desc: "راقب الاستخدامات، النقاط، العملاء، والفروع من لوحة تحكم مستقلة.",
    icon: BarChart3,
  },
];

export const useCases: {
  title: string;
  desc: string;
  icon: LucideIcon;
  metric: string;
}[] = [
  {
    title: "المتاجر",
    desc: "كوبونات خصم، بطاقات نقاط، عروض موسمية.",
    icon: Store,
    metric: "+32% عودة العملاء",
  },
  {
    title: "العيادات",
    desc: "مواعيد متابعة، عضويات، خصومات مراجعة.",
    icon: Stethoscope,
    metric: "متابعة منتظمة",
  },
  {
    title: "الصالونات",
    desc: "بطاقات زيارات، عروض VIP، باقات شهرية.",
    icon: Scissors,
    metric: "5x استخدام أسهل",
  },
  {
    title: "المطاعم والكافيهات",
    desc: "اشترِ عدد معين واحصل على هدية.",
    icon: Coffee,
    metric: "QR جاهز فوراً",
  },
  {
    title: "النوادي الرياضية",
    desc: "اشتراكات، عضويات، مكافآت حضور.",
    icon: Dumbbell,
    metric: "حضور أعلى",
  },
  {
    title: "مراكز التجميل",
    desc: "نقاط، زيارات، عروض خاصة للعملاء الدائمين.",
    icon: Sparkles,
    metric: "عملاء دائمون",
  },
];

export const features: { label: string; icon: LucideIcon }[] = [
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
  { label: "Apple Wallet وGoogle Wallet", icon: Wallet },
];

export const walletFlow: { label: string; icon: LucideIcon }[] = [
  { label: "إعلان أو رابط", icon: Instagram },
  { label: "صفحة الهبوط", icon: Globe },
  { label: "إضافة للمحفظة", icon: Wallet },
  { label: "زيارة المحل", icon: MapPin },
  { label: "مسح من الموظف", icon: Scan },
  { label: "تحديث النقاط", icon: PartyPopper },
];

export const regionalPoints = [
  "مناسب للمتاجر المحلية والبراندات الناشئة",
  "يدعم اللغة العربية واتجاه RTL",
  "مناسب للعروض الموسمية ورمضان والأعياد",
  "يصلح للشركات الصغيرة والمتوسطة",
  "يقلل الاعتماد على الكوبونات الورقية",
  "يعطي انطباعاً تقنياً فاخراً أمام العملاء",
];

export const pricingPlans: {
  name: string;
  tagline: string;
  popular?: boolean;
  features: string[];
}[] = [
  {
    name: "البداية",
    tagline: "للمشاريع الصغيرة التي تبدأ رحلة الولاء.",
    features: ["عدد محدود من البطاقات", "حملة واحدة", "QR للمشاركة", "تصميم أساسي"],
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
      "إحصائيات متقدمة",
    ],
  },
  {
    name: "الشركات",
    tagline: "للبراندات الكبيرة والسلاسل التجارية.",
    features: [
      "عدد كبير من البطاقات",
      "صلاحيات مستخدمين",
      "دعم مخصص",
      "تكاملات متقدمة",
      "تقارير تفصيلية",
    ],
  },
];

export const navLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "كيف يعمل؟", href: "#how" },
  { label: "التصاميم", href: "#builder" },
  { label: "القطاعات", href: "#cases" },
  { label: "لوحة التحكم", href: "#dashboard" },
  { label: "الأسعار", href: "#pricing" },
];

export const floatingHeroLabels = [
  { label: "QR", icon: QrCode },
  { label: "نقاط", icon: Sparkles },
  { label: "كوبون", icon: Ticket },
  { label: "زيارة جديدة", icon: MapPin },
  { label: "إشعار تلقائي", icon: Bell },
];
