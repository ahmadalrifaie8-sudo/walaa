import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { n as navLinks, W as WalletCardPreview, f as floatingHeroLabels, h as howSteps, b as businessTypes, c as cardTypes, a as cardThemes, u as useCases, w as walletFlow, d as features, r as regionalPoints, p as pricingPlans } from "./WalletCardPreview-B3QTFPs1.mjs";
import { W as WALAA_LOGO_URL, c as createSsrRpc } from "./router-BFw4I9MF.mjs";
import { c as cn } from "./utils-H80jjgLf.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import "../_libs/clerk__react.mjs";
import "../_libs/clerk__shared.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
import "../_libs/stripe.mjs";
import "../_libs/passkit-generator.mjs";
import "../_libs/seroval.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { X, a as Menu, A as ArrowLeft, b as CirclePlay, F as FileXCorner, R as Repeat2, c as ChartBar, d as Sparkles, e as Upload, W as WandSparkles, f as LayoutGrid, T as Ticket, U as Users, g as MapPin, h as Activity, S as Settings, i as TrendingUp, j as CircleDot, k as ChevronLeft, l as Check, I as Instagram, m as Twitter, n as Linkedin, o as Mail, P as Phone } from "../_libs/lucide-react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "../_libs/scheduler.mjs";
import "../_libs/isbot.mjs";
import "./index-CSLGDVeV.mjs";
import "./env-688P9QNN.mjs";
import "./getGlobalStartContext-C6H6C2KH.mjs";
import "./index-CN_0SgWf.mjs";
import "node:process";
import "../_libs/drizzle-orm.mjs";
import "./stripe.server-B_pXH1sp.mjs";
import "./apple.server-D9bfb6F5.mjs";
import "../_libs/nanoid.mjs";
import "node:crypto";
import "../_libs/dequal.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "fs";
import "path";
import "os";
import "net";
import "tls";
import "perf_hooks";
import "events";
import "http";
import "https";
import "node:buffer";
import "node:path";
import "../_libs/joi.mjs";
import "../_libs/hapi__hoek.mjs";
import "../_libs/sideway__formula.mjs";
import "../_libs/sideway__pinpoint.mjs";
import "../_libs/hapi__topo.mjs";
import "../_libs/@sideway/address.mjs";
import "url";
import "../_libs/do-not-zip.mjs";
import "node:fs";
import "../_libs/node-forge.mjs";
import "node:os";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function CTAButton({
  children,
  variant = "primary",
  className,
  href,
  onClick,
  ariaLabel,
  pulse
}) {
  const base = "relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm md:text-base font-semibold transition-all duration-300 will-change-transform";
  const styles = {
    primary: "bg-[color:var(--primary)] text-white shadow-[var(--shadow-glow-blue)] hover:translate-y-[-1px] hover:shadow-[0_18px_70px_-10px_oklch(0.58_0.21_264/0.7)]",
    gold: "bg-[color:var(--gold-accent)] text-[color:var(--background)] shadow-[var(--shadow-glow-gold)] hover:translate-y-[-1px]",
    ghost: "glass text-white hover:bg-white/10"
  }[variant];
  const content = /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.span,
    {
      animate: pulse ? {
        boxShadow: [
          "0 0 0 0 oklch(0.58 0.21 264 / 0.5)",
          "0 0 0 12px oklch(0.58 0.21 264 / 0)"
        ]
      } : void 0,
      transition: pulse ? { duration: 2.4, repeat: Infinity } : void 0,
      className: cn(base, styles, className),
      "aria-label": ariaLabel,
      children
    }
  );
  if (href) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, children: content });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick, "aria-label": ariaLabel, children: content });
}
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.header,
    {
      initial: { y: -30, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      className: cn("fixed inset-x-0 top-0 z-50 transition-all", scrolled ? "py-2" : "py-4"),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "flex items-center justify-between rounded-2xl border border-white/10 px-4 md:px-6 py-2.5 transition-all backdrop-blur-xl",
              scrolled ? "bg-[color:var(--background)]/80 shadow-[var(--shadow-premium)]" : "bg-white/5"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#home", className: "flex items-center gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: WALAA_LOGO_URL, alt: "WalaaPass", className: "h-9 w-9 object-contain" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-extrabold text-white", children: "ولاء باس" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-widest text-[color:var(--muted-foreground)]", children: "WalaaPass" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-1", children: navLinks.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: l.href,
                  className: "rounded-lg px-3 py-2 text-sm text-[color:var(--muted-foreground)] hover:text-white hover:bg-white/5 transition",
                  children: l.label
                },
                l.href
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CTAButton, { variant: "ghost", href: "/#builder", children: "شاهد العرض" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CTAButton, { variant: "primary", href: "/register", children: "جرّب النظام" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  className: "lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg glass text-white",
                  onClick: () => setOpen((o) => !o),
                  "aria-label": "القائمة",
                  children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-5 w-5" })
                }
              )
            ]
          }
        ),
        open && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            className: "lg:hidden mt-2 rounded-2xl glass p-4",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex flex-col gap-1", children: [
              navLinks.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: l.href,
                  onClick: () => setOpen(false),
                  className: "rounded-lg px-3 py-2.5 text-sm text-white hover:bg-white/10",
                  children: l.label
                },
                l.href
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 grid grid-cols-2 gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CTAButton, { variant: "ghost", href: "/#builder", children: "العرض" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CTAButton, { variant: "primary", href: "/register", children: "جرّب النظام" })
              ] })
            ] })
          }
        )
      ] })
    }
  );
}
function AnimatedBackground() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-bg opacity-60" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: { background: "var(--gradient-hero)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute -top-32 -start-32 h-[420px] w-[420px] rounded-full blur-[120px]",
        style: { background: "oklch(0.58 0.21 264 / 0.55)" },
        animate: { x: [0, 30, 0], y: [0, 20, 0] },
        transition: { duration: 12, repeat: Infinity, ease: "easeInOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute top-1/3 end-[-80px] h-[360px] w-[360px] rounded-full blur-[120px]",
        style: { background: "oklch(0.82 0.14 200 / 0.45)" },
        animate: { x: [0, -20, 0], y: [0, 30, 0] },
        transition: { duration: 14, repeat: Infinity, ease: "easeInOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute bottom-[-120px] start-1/3 h-[420px] w-[420px] rounded-full blur-[140px]",
        style: { background: "oklch(0.82 0.15 80 / 0.3)" },
        animate: { x: [0, 40, 0], y: [0, -20, 0] },
        transition: { duration: 16, repeat: Infinity, ease: "easeInOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[color:var(--background)]" })
  ] });
}
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};
const stagger = (delay = 0.08) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay } }
});
const viewportOnce = { once: true, amount: 0.2 };
function HeroSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "home",
      className: "relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32",
      "aria-label": "مقدمة WalaaPass",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedBackground, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container relative mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 lg:gap-8 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              variants: stagger(0.12),
              initial: "hidden",
              animate: "show",
              className: "text-center lg:text-start",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.span,
                  {
                    variants: fadeUp,
                    className: "inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-[color:var(--cyan-accent)]",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[color:var(--cyan-accent)] animate-pulse" }),
                      "منصة الولاء الرقمية للعراق والخليج"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.h1,
                  {
                    variants: fadeUp,
                    className: "mt-5 text-4xl md:text-6xl lg:text-7xl font-black leading-[1.15] tracking-tight text-white",
                    children: [
                      "خلّي عرضك يبقى في",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-brand", children: "محفظة عميلك" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.p,
                  {
                    variants: fadeUp,
                    className: "mt-6 text-base md:text-lg text-[color:var(--muted-foreground)] leading-relaxed max-w-xl mx-auto lg:mx-0",
                    children: [
                      "ولاء باس نظام ذكي لإنشاء الكوبونات وبطاقات الولاء والعضويات الرقمية داخل Apple Wallet",
                      " ",
                      "و Google Wallet، مصمم للمتاجر والعيادات والصالونات والمطاعم في العراق ودول الخليج."
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    variants: fadeUp,
                    className: "mt-8 flex flex-col sm:flex-row items-center gap-3 lg:justify-start justify-center",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(CTAButton, { variant: "primary", href: "/register", pulse: true, children: [
                        "ابدأ بإصدار أول بطاقة",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(CTAButton, { variant: "ghost", href: "#how", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlay, { className: "h-4 w-4" }),
                        "شاهد كيف يعمل"
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    variants: fadeUp,
                    className: "mt-10 flex items-center gap-6 justify-center lg:justify-start text-xs text-[color:var(--muted-foreground)]",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-white", children: "1,200+" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "بطاقة فعّالة" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-px bg-white/10" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-white", children: "+32%" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "عودة العملاء" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-px bg-white/10" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-white", children: "RTL" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "عربية بالكامل" })
                      ] })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.92 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
              className: "relative mx-auto",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    animate: { y: [0, -10, 0] },
                    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                    className: "relative mx-auto w-[300px] md:w-[340px] rounded-[44px] border border-white/10 bg-black/60 p-3 shadow-[var(--shadow-premium)] backdrop-blur-xl",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[34px] bg-gradient-to-b from-[#0a1330] to-[#050816] p-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mb-3 h-1 w-16 rounded-full bg-white/15" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        WalletCardPreview,
                        {
                          theme: "blue",
                          cardType: "points",
                          businessName: "Café Nova",
                          offer: "اشترِ 5 واحصل على 1 مجاناً"
                        }
                      )
                    ] })
                  }
                ),
                floatingHeroLabels.map((lab, i) => {
                  const positions = [
                    "top-4 -start-6",
                    "top-1/3 -end-4",
                    "bottom-24 -start-8",
                    "bottom-10 -end-2",
                    "top-1/2 -start-12"
                  ];
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, scale: 0.8 },
                      animate: { opacity: 1, scale: 1, y: [0, -6, 0] },
                      transition: {
                        opacity: { delay: 0.6 + i * 0.15, duration: 0.5 },
                        scale: { delay: 0.6 + i * 0.15, duration: 0.5 },
                        y: {
                          delay: 0.6 + i * 0.15,
                          duration: 4 + i,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }
                      },
                      className: `absolute ${positions[i]} hidden md:flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs text-white shadow-[var(--shadow-glow-blue)]`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(lab.icon, { className: "h-3.5 w-3.5 text-[color:var(--cyan-accent)]" }),
                        lab.label
                      ]
                    },
                    lab.label
                  );
                })
              ]
            }
          )
        ] }) })
      ]
    }
  );
}
function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      variants: fadeUp,
      initial: "hidden",
      whileInView: "show",
      viewport: viewportOnce,
      className: center ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
      children: [
        eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block rounded-full glass px-4 py-1.5 text-xs font-medium text-[color:var(--cyan-accent)]", children: eyebrow }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-3xl md:text-5xl font-bold leading-tight tracking-tight text-white", children: title }),
        subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-base md:text-lg text-[color:var(--muted-foreground)] leading-relaxed", children: subtitle })
      ]
    }
  );
}
function GlassCard({ className, children, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "relative rounded-2xl glass shadow-[var(--shadow-premium)] overflow-hidden",
        className
      ),
      ...props,
      children
    }
  );
}
const items = [
  { icon: FileXCorner, title: "العروض تضيع", desc: "العميل قد ينسى الكوبون أو لا يحتفظ بالصورة." },
  {
    icon: Repeat2,
    title: "لا توجد عودة منظمة",
    desc: "بدون نظام ولاء، كل زيارة تنتهي بدون متابعة."
  },
  {
    icon: ChartBar,
    title: "لا توجد بيانات واضحة",
    desc: "صاحب المشروع لا يعرف من استخدم العرض ومن عاد."
  }
];
function ProblemSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-20 md:py-28", "aria-label": "المشكلة", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        eyebrow: "المشكلة",
        title: "الكوبون الورقي يُنسى… لكن البطاقة داخل الهاتف تبقى"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        variants: stagger(0.1),
        initial: "hidden",
        whileInView: "show",
        viewport: viewportOnce,
        className: "mt-12 grid md:grid-cols-3 gap-5",
        children: items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: fadeUp, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-7 h-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--primary)]/15 text-[color:var(--cyan-accent)] ring-1 ring-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(it.icon, { className: "h-6 w-6" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 text-xl font-bold text-white", children: it.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]", children: it.desc })
        ] }) }, it.title))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        variants: fadeUp,
        initial: "hidden",
        whileInView: "show",
        viewport: viewportOnce,
        className: "mt-10 mx-auto max-w-3xl rounded-2xl glass p-5 md:p-6 flex items-center gap-4 text-center md:text-start",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[color:var(--gold-accent)]/20 text-[color:var(--gold-accent)] ring-1 ring-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base md:text-lg text-white", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-[color:var(--gold-accent)]", children: "ولاء باس" }),
            " يحوّل العرض من ورقة مؤقتة إلى علاقة مستمرة مع العميل."
          ] })
        ]
      }
    )
  ] }) });
}
function HowItWorks() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "how", className: "relative py-20 md:py-28", "aria-label": "كيف يعمل", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        eyebrow: "كيف يعمل؟",
        title: "خمس خطوات بسيطة من الفكرة إلى أول بطاقة",
        subtitle: "من رفع الشعار وحتى متابعة الاستخدامات، كل شيء داخل لوحة تحكم واحدة."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-12 right-0 left-0 hidden lg:block h-px bg-gradient-to-l from-transparent via-white/15 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.ol,
        {
          variants: stagger(0.1),
          initial: "hidden",
          whileInView: "show",
          viewport: viewportOnce,
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5",
          children: howSteps.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.li, { variants: fadeUp, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-6 h-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[color:var(--primary)] to-[color:var(--cyan-accent)] text-white shadow-[var(--shadow-glow-blue)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "h-5 w-5" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-2xl font-black text-white/15", children: [
                "0",
                i + 1
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 text-lg font-bold text-white", children: s.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]", children: s.desc })
          ] }) }, s.title))
        }
      )
    ] })
  ] }) });
}
function CardBuilderDemo() {
  const [businessType, setBusinessType] = reactExports.useState("كافيه");
  const [cardType, setCardType] = reactExports.useState("points");
  const [theme, setTheme] = reactExports.useState("blue");
  const [offer, setOffer] = reactExports.useState("اشترِ 5 واحصل على 1 مجاناً");
  const [businessName, setBusinessName] = reactExports.useState("Café Nova");
  const [logoUrl, setLogoUrl] = reactExports.useState(null);
  const fileRef = reactExports.useRef(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "builder", className: "relative py-20 md:py-28", "aria-label": "منشئ البطاقات", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        eyebrow: "منشئ البطاقات",
        title: "صمّم بطاقة مشروعك خلال دقائق",
        subtitle: "جرّب التحكم بالتصميم ونوع البطاقة والعرض، وشاهد كيف ستظهر داخل محفظة عميلك."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        variants: fadeUp,
        initial: "hidden",
        whileInView: "show",
        viewport: viewportOnce,
        className: "mt-14 grid lg:grid-cols-2 gap-8 lg:gap-10 items-start",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "order-1 lg:order-2 sticky top-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            WalletCardPreview,
            {
              theme,
              cardType,
              businessName,
              offer,
              logoUrl
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "order-2 lg:order-1 rounded-3xl glass p-6 md:p-8 space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "شعار المشروع" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => fileRef.current?.click(),
                  className: "mt-2 w-full flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/15 bg-white/5 px-4 py-3 text-start hover:border-[color:var(--cyan-accent)]/50 transition",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden", children: logoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoUrl, alt: "logo", className: "h-full w-full object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-4 w-4 text-white" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-white", children: [
                        logoUrl ? "تم رفع الشعار" : "ضع شعار مشروعك",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-[color:var(--muted-foreground)]", children: "PNG / JPG / SVG" })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[color:var(--cyan-accent)]", children: "تصفّح" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileRef,
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: (e) => {
                    const f = e.target.files?.[0];
                    if (f) setLogoUrl(URL.createObjectURL(f));
                  }
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "اسم المشروع" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: businessName,
                  onChange: (e) => setBusinessName(e.target.value),
                  className: "mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[color:var(--cyan-accent)]/50",
                  placeholder: "اسم المتجر أو العيادة"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "نوع المشروع" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-2", children: businessTypes.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { active: businessType === b, onClick: () => setBusinessType(b), children: b }, b)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "نوع البطاقة" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 grid grid-cols-2 md:grid-cols-5 gap-2", children: cardTypes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setCardType(c.key),
                  className: "flex flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-3 text-xs transition " + (cardType === c.key ? "border-[color:var(--cyan-accent)] bg-[color:var(--primary)]/15 text-white shadow-[var(--shadow-glow-blue)]" : "border-white/10 bg-white/5 text-[color:var(--muted-foreground)] hover:text-white"),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, { className: "h-4 w-4" }),
                    c.label
                  ]
                },
                c.key
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "الثيم اللوني" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-2", children: Object.keys(cardThemes).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setTheme(k),
                  className: "group flex items-center gap-2 rounded-xl border px-3 py-2 text-xs transition " + (theme === k ? "border-white/40" : "border-white/10 hover:border-white/25"),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "h-5 w-8 rounded-md ring-1 ring-white/20",
                        style: { background: cardThemes[k].gradient }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: theme === k ? "text-white" : "text-[color:var(--muted-foreground)] group-hover:text-white",
                        children: cardThemes[k].label
                      }
                    )
                  ]
                },
                k
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "نص العرض" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  value: offer,
                  onChange: (e) => setOffer(e.target.value),
                  rows: 2,
                  className: "mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[color:var(--cyan-accent)]/50 resize-none",
                  placeholder: "اكتب العرض هنا"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CTAButton, { variant: "primary", href: "/app/campaigns/new", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(WandSparkles, { className: "h-4 w-4" }),
                "إصدار البطاقة"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 text-xs text-[color:var(--muted-foreground)]", children: [
                "نشاط مختار: ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: businessType })
              ] })
            ] })
          ] })
        ]
      }
    )
  ] }) });
}
function Label({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-semibold uppercase tracking-wider text-[color:var(--cyan-accent)]", children });
}
function Pill({
  active,
  onClick,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      className: "rounded-full px-4 py-1.5 text-sm transition border " + (active ? "bg-[color:var(--primary)] text-white border-[color:var(--primary)] shadow-[var(--shadow-glow-blue)]" : "bg-white/5 text-[color:var(--muted-foreground)] border-white/10 hover:text-white"),
      children
    }
  );
}
function BusinessUseCases() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "cases", className: "relative py-20 md:py-28", "aria-label": "القطاعات", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        eyebrow: "القطاعات",
        title: "مصمم لكل مشروع يريد عودة عملائه",
        subtitle: "من المتاجر الصغيرة إلى السلاسل التجارية، اختر ما يناسب نشاطك."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        variants: stagger(0.08),
        initial: "hidden",
        whileInView: "show",
        viewport: viewportOnce,
        className: "mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5",
        children: useCases.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            variants: fadeUp,
            whileHover: { y: -6, scale: 1.015 },
            transition: { type: "spring", stiffness: 260, damping: 20 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-6 h-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[color:var(--primary)]/30 to-[color:var(--cyan-accent)]/20 text-[color:var(--cyan-accent)] ring-1 ring-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, { className: "h-6 w-6" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-[color:var(--gold-accent)]/15 px-2.5 py-1 text-[11px] font-semibold text-[color:var(--gold-accent)] ring-1 ring-[color:var(--gold-accent)]/30", children: c.metric })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 text-xl font-bold text-white", children: c.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)]", children: c.desc })
            ] })
          },
          c.title
        ))
      }
    )
  ] }) });
}
const sidebar = [
  { label: "الحملات", icon: LayoutGrid, active: true },
  { label: "البطاقات", icon: Ticket },
  { label: "العملاء", icon: Users },
  { label: "الفروع", icon: MapPin },
  { label: "الاستخدامات", icon: Activity },
  { label: "الإعدادات", icon: Settings }
];
const stats = [
  { label: "إجمالي البطاقات", value: "1,248", delta: "+12%" },
  { label: "الاستخدامات هذا الشهر", value: "386", delta: "+24%" },
  { label: "العملاء العائدون", value: "41%", delta: "+6%" },
  { label: "الحملات النشطة", value: "12", delta: "+2" }
];
const rows = [
  { name: "أحمد ع.", type: "نقاط", status: "نشطة", last: "اليوم" },
  { name: "Sara H.", type: "كوبون", status: "مستخدمة", last: "أمس" },
  { name: "محمد ك.", type: "VIP", status: "نشطة", last: "قبل ساعتين" },
  { name: "Layla R.", type: "ختمات", status: "نشطة", last: "اليوم" },
  { name: "علي ف.", type: "هدية", status: "منتهية", last: "قبل أسبوع" }
];
function DashboardPreview() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "dashboard", className: "relative py-20 md:py-28", "aria-label": "لوحة التحكم", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        eyebrow: "لوحة التحكم",
        title: "إدارة مستقلة لكل مشروع وكل حملة",
        subtitle: "كل ما تحتاجه من إحصائيات وعملاء وبطاقات في شاشة واحدة فاخرة."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        variants: fadeUp,
        initial: "hidden",
        whileInView: "show",
        viewport: viewportOnce,
        className: "mt-14 rounded-3xl glass p-3 md:p-4 shadow-[var(--shadow-premium)]",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl bg-[color:var(--surface-2)]/80 backdrop-blur p-2 md:p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-12 gap-3 md:gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "col-span-12 lg:col-span-3 rounded-xl bg-black/40 p-3 ring-1 ring-white/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 px-2 text-[10px] uppercase tracking-widest text-[color:var(--muted-foreground)]", children: "قائمة سريعة" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: sidebar.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                className: "w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition " + (s.active ? "bg-[color:var(--primary)]/20 text-white ring-1 ring-[color:var(--primary)]/40" : "text-[color:var(--muted-foreground)] hover:bg-white/5 hover:text-white"),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "h-4 w-4" }),
                  s.label
                ]
              }
            ) }, s.label)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-12 lg:col-span-9 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-white/5 ring-1 ring-white/10 p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-[color:var(--muted-foreground)]", children: s.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-end justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-extrabold text-white", children: s.value }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[11px] text-[color:var(--success)]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3 w-3" }),
                  s.delta
                ] })
              ] })
            ] }, s.label)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-1 rounded-xl bg-gradient-to-br from-[color:var(--primary)]/30 to-[color:var(--cyan-accent)]/10 ring-1 ring-white/10 p-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[color:var(--cyan-accent)] text-xs font-semibold", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleDot, { className: "h-3 w-3 animate-pulse" }),
                  "حملة نشطة"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-lg font-bold text-white", children: "عرض القهوة المجانية" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-[color:var(--muted-foreground)]", children: "اشترِ 5 واحصل على 1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-end justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-extrabold text-white", children: "386" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-[color:var(--muted-foreground)]", children: "استخدام" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-[color:var(--success)]/20 px-2.5 py-1 text-[11px] text-[color:var(--success)] ring-1 ring-[color:var(--success)]/40", children: "نشط" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 rounded-xl bg-black/30 ring-1 ring-white/5 overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-white/5 flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-white", children: "آخر العملاء" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[color:var(--muted-foreground)]", children: "5 من 1,248" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "text-[11px] uppercase tracking-wider text-[color:var(--muted-foreground)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-start font-medium", children: "العميل" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-start font-medium", children: "النوع" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-start font-medium", children: "الحالة" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-start font-medium", children: "آخر زيارة" })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-white/5 hover:bg-white/[0.03]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-white", children: r.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-[color:var(--muted-foreground)]", children: r.type }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "rounded-full px-2 py-0.5 text-[11px] ring-1 " + (r.status === "نشطة" ? "bg-[color:var(--success)]/15 text-[color:var(--success)] ring-[color:var(--success)]/30" : r.status === "مستخدمة" ? "bg-[color:var(--cyan-accent)]/15 text-[color:var(--cyan-accent)] ring-[color:var(--cyan-accent)]/30" : "bg-white/10 text-[color:var(--muted-foreground)] ring-white/15"),
                        children: r.status
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-[color:var(--muted-foreground)]", children: r.last })
                  ] }, i)) })
                ] })
              ] })
            ] })
          ] })
        ] }) })
      }
    )
  ] }) });
}
function WalletFlow() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-20 md:py-28", "aria-label": "رحلة العميل", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        eyebrow: "رحلة العميل",
        title: "من إعلانك إلى محفظة العميل",
        subtitle: "لا يحتاج العميل إلى تحميل تطبيق جديد. يفتح الرابط ويضيف البطاقة إلى المحفظة خلال ثوانٍ."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        variants: stagger(0.08),
        initial: "hidden",
        whileInView: "show",
        viewport: viewportOnce,
        className: "mt-14 flex flex-wrap lg:flex-nowrap items-stretch justify-center gap-3",
        children: walletFlow.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 grow basis-[140px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeUp, className: "flex-1 rounded-2xl glass p-4 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[color:var(--primary)] to-[color:var(--cyan-accent)] text-white shadow-[var(--shadow-glow-blue)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-sm font-semibold text-white", children: s.label })
          ] }),
          i < walletFlow.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "hidden lg:block h-5 w-5 shrink-0 text-[color:var(--cyan-accent)]/70" })
        ] }, s.label))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 text-center text-xs text-[color:var(--muted-foreground)] max-w-2xl mx-auto", children: "يمكن دعم التذكير والتنبيهات حسب إعدادات الهاتف والمحفظة." })
  ] }) });
}
function FeatureGrid() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-20 md:py-28", "aria-label": "المميزات", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { eyebrow: "المميزات", title: "كل ما تحتاجه لبناء برنامج ولاء احترافي" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        variants: stagger(0.04),
        initial: "hidden",
        whileInView: "show",
        viewport: viewportOnce,
        className: "mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4",
        children: features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            variants: fadeUp,
            whileHover: { y: -3 },
            className: "rounded-xl glass p-4 md:p-5 flex items-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[color:var(--primary)]/15 text-[color:var(--cyan-accent)] ring-1 ring-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: "h-5 w-5" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-white", children: f.label })
            ]
          },
          f.label
        ))
      }
    )
  ] }) });
}
function RegionalTrustSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-20 md:py-28", "aria-label": "السوق المحلي", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        eyebrow: "المنطقة",
        title: "مبني بعقلية السوق العراقي والخليجي",
        subtitle: "من البصرة إلى دبي، من المتجر الصغير إلى السلسلة الكبرى."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 grid lg:grid-cols-5 gap-8 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          variants: fadeUp,
          initial: "hidden",
          whileInView: "show",
          viewport: viewportOnce,
          className: "lg:col-span-2 relative aspect-square max-w-md mx-auto",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full bg-[color:var(--primary)]/20 blur-3xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 400 400", className: "relative w-full h-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("radialGradient", { id: "rg", cx: "50%", cy: "50%", r: "50%", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "#22d3ee", stopOpacity: "0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "#2563eb", stopOpacity: "0" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "200", cy: "200", r: "180", fill: "url(#rg)" }),
              [40, 80, 120, 160].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx: "200",
                  cy: "200",
                  r,
                  fill: "none",
                  stroke: "rgba(255,255,255,0.08)",
                  strokeDasharray: "3 4"
                },
                r
              )),
              [
                { x: 200, y: 130, label: "بغداد" },
                { x: 130, y: 200, label: "أربيل" },
                { x: 230, y: 240, label: "الرياض" },
                { x: 280, y: 200, label: "دبي" },
                { x: 170, y: 280, label: "الكويت" },
                { x: 270, y: 290, label: "الدوحة" }
              ].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: p.x, cy: p.y, r: "5", fill: "#22d3ee" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("circle", { cx: p.x, cy: p.y, r: "10", fill: "#22d3ee", opacity: "0.25", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("animate", { attributeName: "r", values: "6;14;6", dur: "3s", repeatCount: "indefinite" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "animate",
                    {
                      attributeName: "opacity",
                      values: "0.4;0;0.4",
                      dur: "3s",
                      repeatCount: "indefinite"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "text",
                  {
                    x: p.x,
                    y: p.y - 12,
                    textAnchor: "middle",
                    className: "fill-white text-[10px]",
                    style: { fontFamily: "var(--font-arabic)" },
                    children: p.label
                  }
                )
              ] }, p.label))
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.ul,
        {
          variants: stagger(0.08),
          initial: "hidden",
          whileInView: "show",
          viewport: viewportOnce,
          className: "lg:col-span-3 grid sm:grid-cols-2 gap-3",
          children: regionalPoints.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.li,
            {
              variants: fadeUp,
              className: "flex items-start gap-3 rounded-xl glass p-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[color:var(--success)]/20 text-[color:var(--success)] ring-1 ring-[color:var(--success)]/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-white", children: p })
              ]
            },
            p
          ))
        }
      )
    ] })
  ] }) });
}
function PricingSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "pricing", className: "relative py-20 md:py-28", "aria-label": "الأسعار", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        eyebrow: "الأسعار",
        title: "خطط مرنة تنمو مع مشروعك",
        subtitle: "ابدأ صغيراً وتوسّع وقت ما تحتاج. اطلب عرض سعر مخصص لمشروعك."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        variants: stagger(0.1),
        initial: "hidden",
        whileInView: "show",
        viewport: viewportOnce,
        className: "mt-14 grid md:grid-cols-3 gap-5 items-stretch",
        children: pricingPlans.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            variants: fadeUp,
            className: "relative rounded-3xl p-6 md:p-7 ring-1 transition " + (p.popular ? "bg-gradient-to-b from-[color:var(--primary)]/20 to-transparent ring-[color:var(--cyan-accent)]/40 shadow-[var(--shadow-glow-blue)]" : "glass ring-white/10"),
            children: [
              p.popular && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -top-3 start-1/2 -translate-x-1/2 rounded-full bg-[color:var(--gold-accent)] px-3 py-1 text-[11px] font-bold text-[color:var(--background)] flex items-center gap-1 shadow-[var(--shadow-glow-gold)]", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3 w-3" }),
                "الأكثر طلباً"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold text-white", children: p.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-sm text-[color:var(--muted-foreground)]", children: p.tagline }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-black text-white", children: "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-[color:var(--muted-foreground)] mb-1.5", children: "سعر مخصص" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-2.5", children: p.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5 text-sm text-white", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[color:var(--success)]/20 text-[color:var(--success)] ring-1 ring-[color:var(--success)]/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }) }),
                f
              ] }, f)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-7", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                CTAButton,
                {
                  variant: p.popular ? "primary" : "ghost",
                  href: "/register",
                  className: "w-full",
                  children: "اطلب عرض سعر"
                }
              ) })
            ]
          },
          p.name
        ))
      }
    )
  ] }) });
}
const submitLead = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  name: stringType().min(1),
  email: stringType().email(),
  phone: stringType().optional(),
  message: stringType().optional()
})).handler(createSsrRpc("ac26f9916c7bdd965311fc480dedcbec6114fdeb4d8b9ad70ef485ea13cf1d4f"));
function LeadForm() {
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [message, setMessage] = reactExports.useState("");
  const [done, setDone] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await submitLead({ data: { name, email, phone, message } });
      setDone(true);
    } finally {
      setLoading(false);
    }
  }
  if (done) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[color:var(--success)] text-center py-4", children: "شكراً! سنتواصل معك قريباً." });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "mt-6 grid gap-3 max-w-md mx-auto text-start", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        required: true,
        placeholder: "الاسم",
        value: name,
        onChange: (e) => setName(e.target.value),
        className: "rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        required: true,
        type: "email",
        placeholder: "البريد",
        value: email,
        onChange: (e) => setEmail(e.target.value),
        className: "rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        placeholder: "الهاتف",
        value: phone,
        onChange: (e) => setPhone(e.target.value),
        className: "rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        placeholder: "رسالة (اختياري)",
        value: message,
        onChange: (e) => setMessage(e.target.value),
        className: "rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm resize-none"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "submit",
        disabled: loading,
        className: "rounded-xl bg-[color:var(--primary)] py-3 font-semibold text-sm disabled:opacity-50",
        children: loading ? "جاري الإرسال..." : "إرسال الطلب"
      }
    )
  ] });
}
function FinalCTA() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "cta", className: "relative py-20 md:py-28", "aria-label": "ابدأ الآن", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      variants: fadeUp,
      initial: "hidden",
      whileInView: "show",
      viewport: viewportOnce,
      className: "relative overflow-hidden rounded-3xl p-10 md:p-16 text-center",
      style: {
        background: "linear-gradient(135deg, oklch(0.22 0.08 270 / 0.9), oklch(0.3 0.18 264 / 0.7))"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-bg opacity-40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-32 start-1/2 -translate-x-1/2 h-72 w-[600px] rounded-full bg-[color:var(--primary)]/40 blur-3xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-5xl font-black text-white leading-tight", children: "جاهز تخلي عملاءك يرجعون؟" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-base md:text-lg text-white/80 max-w-2xl mx-auto", children: "ابدأ بإصدار أول بطاقة رقمية لمشروعك، واجعل عروضك محفوظة في هاتف العميل بدل أن تضيع في الرسائل والصور." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-col sm:flex-row items-center justify-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CTAButton, { variant: "primary", href: "/register", pulse: true, children: [
              "ابدأ الآن",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CTAButton, { variant: "ghost", href: "/login", children: "تسجيل الدخول" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LeadForm, {})
        ] })
      ]
    }
  ) }) });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "relative border-t border-white/10 py-14 mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-4 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: WALAA_LOGO_URL, alt: "WalaaPass", className: "h-10 w-10 object-contain" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-base font-extrabold text-white", children: "ولاء باس" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-widest text-[color:var(--muted-foreground)]", children: "WalaaPass" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm leading-relaxed text-[color:var(--muted-foreground)] max-w-md", children: "منصة عربية لإصدار بطاقات الولاء والكوبونات والعضويات الرقمية داخل Apple Wallet وGoogle Wallet للمتاجر والعيادات والمطاعم في العراق ودول الخليج." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 flex items-center gap-2", children: [Instagram, Twitter, Linkedin].map((Icon, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "#",
            className: "inline-flex h-9 w-9 items-center justify-center rounded-lg glass text-white hover:bg-white/10",
            "aria-label": "social",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" })
          },
          i
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-bold text-white", children: "المنتج" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-3 space-y-2 text-sm text-[color:var(--muted-foreground)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#how", className: "hover:text-white", children: "كيف يعمل" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#builder", className: "hover:text-white", children: "منشئ البطاقات" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#dashboard", className: "hover:text-white", children: "لوحة التحكم" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#pricing", className: "hover:text-white", children: "الأسعار" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/legal/privacy", className: "hover:text-white", children: "الخصوصية" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/legal/terms", className: "hover:text-white", children: "الشروط" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-bold text-white", children: "تواصل" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-3 space-y-2 text-sm text-[color:var(--muted-foreground)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-4 w-4" }),
            " hello@walaapass.com"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4" }),
            " +964 000 000 0000"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "بغداد · الرياض · دبي" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[color:var(--muted-foreground)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " WalaaPass · ولاء باس. جميع الحقوق محفوظة."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center md:text-end max-w-2xl", children: "Apple Wallet وGoogle Wallet علامات تجارية مملوكة لأصحابها. ولاء باس يستخدمها كقنوات لحفظ البطاقات الرقمية ولا يدّعي ملكيتها." })
    ] })
  ] }) });
}
function Index() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[color:var(--background)] text-white overflow-x-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ProblemSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(HowItWorks, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardBuilderDemo, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(BusinessUseCases, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardPreview, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WalletFlow, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FeatureGrid, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RegionalTrustSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PricingSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FinalCTA, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
export {
  Index as component
};
