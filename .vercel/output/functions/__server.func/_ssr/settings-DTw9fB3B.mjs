import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQuery, a as useMutation } from "../_libs/tanstack__react-query.mjs";
import { c as createSsrRpc } from "./router-BFw4I9MF.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import { c as createBranch, l as listBranches } from "./redemption.functions-CvuXRlqS.mjs";
import "../_libs/clerk__react.mjs";
import "../_libs/clerk__shared.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
import "../_libs/stripe.mjs";
import "../_libs/passkit-generator.mjs";
import "../_libs/seroval.mjs";
import { o as objectType, e as enumType } from "../_libs/zod.mjs";
import "../_libs/tanstack__query-core.mjs";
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
const getBillingStatus = createServerFn({
  method: "GET"
}).handler(createSsrRpc("cfe35b6370936dc222588ee7026b3b6e65dd59704ab5c73fa0d3453e0bd07725"));
const startCheckout = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  plan: enumType(["starter", "growth", "enterprise"])
})).handler(createSsrRpc("b97933de01c50630cbf5b7a020c11a0266213ecac434ef35b361c9eb533733e7"));
const openBillingPortal = createServerFn({
  method: "GET"
}).handler(createSsrRpc("fa93790c4d6183e83da9545221379f0dc0506a855934bc540fd037ca9653a5dc"));
function SettingsPage() {
  const {
    data: billing
  } = useQuery({
    queryKey: ["billing-status"],
    queryFn: () => getBillingStatus()
  });
  const {
    data: branches = [],
    refetch
  } = useQuery({
    queryKey: ["branches"],
    queryFn: () => listBranches()
  });
  const [branchName, setBranchName] = reactExports.useState("");
  const checkout = useMutation({
    mutationFn: (plan) => startCheckout({
      data: {
        plan
      }
    }),
    onSuccess: ({
      url
    }) => {
      window.location.href = url;
    }
  });
  const portal = useMutation({
    mutationFn: () => openBillingPortal(),
    onSuccess: ({
      url
    }) => {
      window.location.href = url;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 max-w-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", children: "الإعدادات" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-2xl glass p-5 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold", children: "الاشتراك" }),
      billing?.stripe ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        ["starter", "growth", "enterprise"].map((plan) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => checkout.mutate(plan), className: "rounded-lg bg-[color:var(--primary)] px-3 py-1.5 text-sm", children: [
          "ترقية — ",
          plan
        ] }, plan)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => portal.mutate(), className: "rounded-lg glass px-3 py-1.5 text-sm", children: "بوابة الفوترة" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/60", children: "أضف مفاتيح Stripe في متغيرات البيئة لتفعيل المدفوعات." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-2xl glass p-5 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold", children: "الفروع" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "text-sm space-y-1", children: branches.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        b.name,
        " ",
        b.city ? `· ${b.city}` : ""
      ] }, b.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: branchName, onChange: (e) => setBranchName(e.target.value), placeholder: "اسم فرع جديد", className: "flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: async () => {
          if (!branchName.trim()) return;
          await createBranch({
            data: {
              name: branchName
            }
          });
          setBranchName("");
          refetch();
        }, className: "rounded-xl bg-[color:var(--primary)] px-4 py-2 text-sm", children: "إضافة" })
      ] })
    ] })
  ] });
}
export {
  SettingsPage as component
};
