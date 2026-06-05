import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { C as CampaignEditor } from "./CampaignEditor-B8Ys32Vc.mjs";
import { b as Route$1 } from "./router-BFw4I9MF.mjs";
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
import "./WalletCardPreview-B3QTFPs1.mjs";
import "../_libs/lucide-react.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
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
function CampaignEditPage() {
  const {
    campaign
  } = Route$1.useLoaderData();
  if (!campaign) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", children: "تعديل الحملة" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60", children: "لم نتمكن من العثور على هذه الحملة أو أنها غير متاحة لحسابك." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/campaigns", className: "text-sm text-[color:var(--cyan-accent)]", children: "العودة إلى الحملات" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CampaignEditor, { mode: "edit", campaign });
}
export {
  CampaignEditPage as component
};
