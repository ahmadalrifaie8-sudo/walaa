import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate, O as Outlet, h as useRouterState, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { W as WALAA_LOGO_URL, c as createSsrRpc } from "./router-BFw4I9MF.mjs";
import { c as cn } from "./utils-H80jjgLf.mjs";
import { u as useAuth, d as UserButton } from "../_libs/clerk__react.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import "../_libs/clerk__shared.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
import "../_libs/stripe.mjs";
import "../_libs/passkit-generator.mjs";
import "../_libs/seroval.mjs";
import { L as LayoutDashboard, M as Megaphone, U as Users, Q as QrCode, C as ChartColumn, S as Settings } from "../_libs/lucide-react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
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
import "../_libs/tanstack__query-core.mjs";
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
const nav = [
  { to: "/app", label: "نظرة عامة", icon: LayoutDashboard, end: true },
  { to: "/app/campaigns", label: "الحملات", icon: Megaphone },
  { to: "/app/customers", label: "العملاء", icon: Users },
  { to: "/app/scan", label: "مسح", icon: QrCode },
  { to: "/app/analytics", label: "التقارير", icon: ChartColumn },
  { to: "/app/settings", label: "الإعدادات", icon: Settings }
];
function AppShell({
  children,
  appUser
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[color:var(--background)] text-white flex", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "hidden md:flex w-64 flex-col border-e border-white/10 p-4 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: WALAA_LOGO_URL, alt: "", className: "h-9 w-9" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", children: "ولاء باس" })
      ] }),
      nav.map((item) => {
        const active = item.end ? pathname === item.to : pathname.startsWith(item.to);
        const Icon = item.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: item.to,
            className: cn(
              "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition",
              active ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
              item.label
            ]
          },
          item.to
        );
      })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between border-b border-white/10 px-4 md:px-8 py-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden font-bold truncate max-w-[200px]", children: appUser?.organizationName ?? "لوحة التحكم" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ms-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserButton, { afterSignOutUrl: "/" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 p-4 md:p-8 overflow-auto", children })
    ] })
  ] });
}
createServerFn({
  method: "POST"
}).inputValidator(objectType({
  businessName: stringType().optional()
}).optional()).handler(createSsrRpc("34e39d9be91beec458ae792b6c6d94a1109bf361c47c2603d45c367ef8137670"));
const getCurrentAppUser = createServerFn({
  method: "GET"
}).handler(createSsrRpc("7eaf963c01e1e5e016900ef7283f85cf4520ee6dd25287266df929eaef52e747"));
function AppLayout() {
  const {
    isLoaded,
    isSignedIn
  } = useAuth();
  const navigate = useNavigate();
  const {
    data: appUser,
    isLoading,
    isError
  } = useQuery({
    queryKey: ["app-user"],
    queryFn: () => getCurrentAppUser(),
    enabled: isLoaded && isSignedIn,
    retry: 1
  });
  reactExports.useEffect(() => {
    if (isLoaded && !isSignedIn) {
      void navigate({
        to: "/login"
      });
    }
  }, [isLoaded, isSignedIn, navigate]);
  if (!isLoaded || isSignedIn && isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[color:var(--background)] flex items-center justify-center text-white/60", children: "جاري تحميل لوحة التحكم..." });
  }
  if (!isSignedIn) {
    return null;
  }
  if (isError || !appUser) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[color:var(--background)] flex flex-col items-center justify-center gap-4 px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white", children: "تعذّر ربط حسابك بقاعدة البيانات." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50", children: "تأكد من DATABASE_URL في .env ثم أعد تشغيل السيرفر." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "rounded-xl bg-[color:var(--primary)] px-4 py-2 text-sm", onClick: () => void navigate({
        to: "/login"
      }), children: "العودة لتسجيل الدخول" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { appUser, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
export {
  AppLayout as component
};
