import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { H as Html5Qrcode } from "../_libs/html5-qrcode.mjs";
import { r as resolvePassByQr, a as redeemCustomerPass } from "./redemption.functions-CvuXRlqS.mjs";
import "../_libs/clerk__react.mjs";
import "../_libs/clerk__shared.mjs";
import "../_libs/seroval.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
import "../_libs/stripe.mjs";
import "../_libs/passkit-generator.mjs";
import "./router-BFw4I9MF.mjs";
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
function ScanPage() {
  const scannerRef = reactExports.useRef(null);
  const [status, setStatus] = reactExports.useState("جاهز للمسح");
  const [lastPassId, setLastPassId] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const id = "qr-reader";
    const scanner = new Html5Qrcode(id);
    scannerRef.current = scanner;
    scanner.start({
      facingMode: "environment"
    }, {
      fps: 8,
      qrbox: {
        width: 240,
        height: 240
      }
    }, async (decoded) => {
      setStatus("جاري التحقق...");
      const resolved = await resolvePassByQr({
        data: {
          payload: decoded
        }
      });
      if (!resolved) {
        setStatus("بطاقة غير معروفة");
        return;
      }
      setLastPassId(resolved.pass.id);
      setStatus(`${resolved.campaign.businessName} — اختر نوع الاسترداد`);
    }, () => void 0).catch(() => setStatus("تعذّر تشغيل الكاميرا — اسمح بالوصول أو استخدم HTTPS"));
    return () => {
      scanner.stop().catch(() => void 0);
    };
  }, []);
  async function redeem(action) {
    if (!lastPassId) return;
    await redeemCustomerPass({
      data: {
        customerPassId: lastPassId,
        action
      }
    });
    setStatus("تم الاسترداد بنجاح");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", children: "مسح البطاقة" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/60", children: status }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "qr-reader", className: "rounded-2xl overflow-hidden" }),
    lastPassId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => redeem("point"), className: "rounded-xl glass px-4 py-2 text-sm", children: "+ نقطة" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => redeem("stamp"), className: "rounded-xl glass px-4 py-2 text-sm", children: "+ ختم" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => redeem("coupon"), className: "rounded-xl glass px-4 py-2 text-sm", children: "استخدام كوبون" })
    ] })
  ] });
}
export {
  ScanPage as component
};
