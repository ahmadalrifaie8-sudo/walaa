import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { l as listCampaigns } from "./router-BFw4I9MF.mjs";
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
function CampaignsPage() {
  const {
    data: campaigns = [],
    isLoading
  } = useQuery({
    queryKey: ["campaigns"],
    queryFn: () => listCampaigns()
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", children: "الحملات" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/campaigns/new", className: "rounded-xl bg-[color:var(--primary)] px-4 py-2 text-sm font-semibold", children: "حملة جديدة" })
    ] }),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60", children: "جاري التحميل..." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3", children: [
      campaigns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl glass p-4 flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: c.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-white/50", children: [
            c.businessName,
            " · ",
            c.status
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/campaigns/$campaignId/edit", params: {
            campaignId: c.id
          }, className: "text-white/70 hover:text-white", children: "تعديل" }),
          c.status === "published" && /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `/p/${c.slug}`, target: "_blank", rel: "noreferrer", className: "text-[color:var(--cyan-accent)]", children: "رابط العميل" })
        ] })
      ] }, c.id)),
      !isLoading && campaigns.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60", children: "لا توجد حملات بعد." })
    ] })
  ] });
}
export {
  CampaignsPage as component
};
