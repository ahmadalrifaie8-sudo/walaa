import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { g as getDashboardStats } from "./router-BFw4I9MF.mjs";
import "../_libs/clerk__react.mjs";
import "../_libs/clerk__shared.mjs";
import "../_libs/seroval.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
import "../_libs/stripe.mjs";
import "../_libs/passkit-generator.mjs";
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
import "./server-BH1F3Yqc.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "./index-CN_0SgWf.mjs";
import "node:process";
import "../_libs/drizzle-orm.mjs";
import "./stripe.server-B_pXH1sp.mjs";
import "./apple.server-D9bfb6F5.mjs";
import "../_libs/nanoid.mjs";
import "node:crypto";
import "../_libs/zod.mjs";
import "../_libs/dequal.mjs";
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
function AppHome() {
  const {
    data,
    isLoading
  } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => getDashboardStats()
  });
  const stats = [{
    label: "الحملات",
    value: data?.campaigns ?? 0
  }, {
    label: "العملاء",
    value: data?.customers ?? 0
  }, {
    label: "الأحداث",
    value: data?.events ?? 0
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "مرحباً بك في لوحة التحكم" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-white/60 text-sm", children: "تابع حملاتك وعملاءك من مكان واحد." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-3 gap-4", children: stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl glass p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-white/60", children: s.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-black mt-1", children: isLoading ? "—" : s.value })
    ] }, s.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/campaigns/new", className: "inline-flex rounded-xl bg-[color:var(--primary)] px-5 py-3 text-sm font-semibold", children: "إنشاء حملة جديدة" })
  ] });
}
export {
  AppHome as component
};
