import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { W as WalletCardPreview } from "./_ssr/WalletCardPreview-B3QTFPs1.mjs";
import { R as Route$c, t as trackPassEvent, a as claimCustomerPass } from "./_ssr/router-BFw4I9MF.mjs";
import "./_libs/clerk__react.mjs";
import "./_libs/clerk__shared.mjs";
import "./_libs/seroval.mjs";
import "./_libs/dotenv.mjs";
import "./_libs/postgres.mjs";
import "./_libs/stripe.mjs";
import "./_libs/passkit-generator.mjs";
import "./_libs/lucide-react.mjs";
import "./_libs/framer-motion.mjs";
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
import "./_libs/tanstack__query-core.mjs";
import "./_libs/tanstack__react-query.mjs";
import "./_libs/tanstack__react-router.mjs";
import "./_libs/tanstack__router-core.mjs";
import "./_libs/tanstack__history.mjs";
import "./_libs/cookie-es.mjs";
import "./_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "./_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "./_libs/scheduler.mjs";
import "./_libs/isbot.mjs";
import "./_ssr/index-CSLGDVeV.mjs";
import "./_ssr/env-688P9QNN.mjs";
import "./_ssr/getGlobalStartContext-C6H6C2KH.mjs";
import "./_ssr/server-BH1F3Yqc.mjs";
import "node:async_hooks";
import "./_libs/h3-v2.mjs";
import "./_libs/rou3.mjs";
import "./_libs/srvx.mjs";
import "./_ssr/index-CN_0SgWf.mjs";
import "node:process";
import "./_libs/drizzle-orm.mjs";
import "./_ssr/stripe.server-B_pXH1sp.mjs";
import "./_ssr/apple.server-D9bfb6F5.mjs";
import "./_libs/nanoid.mjs";
import "node:crypto";
import "./_libs/zod.mjs";
import "./_libs/dequal.mjs";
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
import "./_libs/joi.mjs";
import "./_libs/hapi__hoek.mjs";
import "./_libs/sideway__formula.mjs";
import "./_libs/sideway__pinpoint.mjs";
import "./_libs/hapi__topo.mjs";
import "./_libs/@sideway/address.mjs";
import "url";
import "./_libs/do-not-zip.mjs";
import "node:fs";
import "./_libs/node-forge.mjs";
import "node:os";
function PublicPassPage() {
  const {
    campaign,
    wallet
  } = Route$c.useLoaderData();
  const {
    slug
  } = Route$c.useParams();
  const [claiming, setClaiming] = reactExports.useState(false);
  const [appleUrl, setAppleUrl] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (campaign) {
      trackPassEvent({
        data: {
          slug,
          eventType: "view"
        }
      });
    }
  }, [campaign, slug]);
  if (!campaign) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[color:var(--background)] flex items-center justify-center text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "الحملة غير موجودة أو غير منشورة." }) });
  }
  async function handleAddToWallet(platform) {
    setClaiming(true);
    try {
      const claim = await claimCustomerPass({
        data: {
          slug
        }
      });
      await trackPassEvent({
        data: {
          slug,
          eventType: "install"
        }
      });
      if (platform === "apple" && claim.appleSerialNumber) {
        setAppleUrl(`/api/wallet/apple/download?serial=${encodeURIComponent(claim.appleSerialNumber)}`);
      }
      if (platform === "google" && claim.googleObjectId) {
        window.open(`https://pay.google.com/gp/v/save/${claim.googleObjectId}`, "_blank");
      }
    } finally {
      setClaiming(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[color:var(--background)] text-white py-16 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-md space-y-8 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", children: campaign.businessName }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm", children: campaign.offerText }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WalletCardPreview, { theme: campaign.theme, cardType: campaign.cardType, businessName: campaign.businessName, offer: campaign.offerText, logoUrl: campaign.logoUrl }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
      wallet.apple && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: claiming, onClick: () => handleAddToWallet("apple"), className: "rounded-xl bg-black px-4 py-3 text-sm font-semibold border border-white/20", children: "أضف إلى Apple Wallet" }),
      wallet.google && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: claiming, onClick: () => handleAddToWallet("google"), className: "rounded-xl bg-[#1a73e8] px-4 py-3 text-sm font-semibold", children: "أضف إلى Google Wallet" }),
      !wallet.apple && !wallet.google && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50", children: "تكامل المحفظة قيد الإعداد. تواصل معنا لتفعيل Apple/Google Wallet." }),
      appleUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: appleUrl, className: "text-sm text-[color:var(--cyan-accent)]", children: "تنزيل ملف البطاقة (.pkpass)" })
    ] })
  ] }) });
}
export {
  PublicPassPage as component
};
