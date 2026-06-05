import { c as createServerRpc } from "./createServerRpc-DcXu2RyM.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import { d as getServerConfig, g as getDb, o as organizations } from "./index-CN_0SgWf.mjs";
import { r as requireAppUser } from "./auth.server-BKcu_Us5.mjs";
import { s as stripeConfigured, c as createCheckoutSession, a as createBillingPortalSession } from "./stripe.server-B_pXH1sp.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
import "../_libs/clerk__backend.mjs";
import "../_libs/stripe.mjs";
import { o as objectType, e as enumType } from "../_libs/zod.mjs";
import { e as eq } from "../_libs/drizzle-orm.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "../_libs/scheduler.mjs";
import "../_libs/isbot.mjs";
import "node:process";
import "./index-CSLGDVeV.mjs";
import "../_libs/clerk__shared.mjs";
import "../_libs/dequal.mjs";
import "./getGlobalStartContext-C6H6C2KH.mjs";
import "fs";
import "path";
import "os";
import "net";
import "tls";
import "perf_hooks";
import "node:crypto";
import "events";
import "http";
import "https";
const getBillingStatus_createServerFn_handler = createServerRpc({
  id: "cfe35b6370936dc222588ee7026b3b6e65dd59704ab5c73fa0d3453e0bd07725",
  name: "getBillingStatus",
  filename: "src/lib/api/billing.functions.ts"
}, (opts) => getBillingStatus.__executeServer(opts));
const getBillingStatus = createServerFn({
  method: "GET"
}).handler(getBillingStatus_createServerFn_handler, async () => {
  return {
    stripe: stripeConfigured()
  };
});
const startCheckout_createServerFn_handler = createServerRpc({
  id: "b97933de01c50630cbf5b7a020c11a0266213ecac434ef35b361c9eb533733e7",
  name: "startCheckout",
  filename: "src/lib/api/billing.functions.ts"
}, (opts) => startCheckout.__executeServer(opts));
const startCheckout = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  plan: enumType(["starter", "growth", "enterprise"])
})).handler(startCheckout_createServerFn_handler, async ({
  data
}) => {
  const user = await requireAppUser();
  const {
    appUrl
  } = getServerConfig();
  const url = await createCheckoutSession({
    organizationId: user.organizationId,
    customerEmail: user.email,
    plan: data.plan,
    successUrl: `${appUrl}/app/settings?billing=success`,
    cancelUrl: `${appUrl}/app/settings?billing=cancel`
  });
  if (!url) throw new Error("STRIPE_NOT_CONFIGURED");
  return {
    url
  };
});
const openBillingPortal_createServerFn_handler = createServerRpc({
  id: "fa93790c4d6183e83da9545221379f0dc0506a855934bc540fd037ca9653a5dc",
  name: "openBillingPortal",
  filename: "src/lib/api/billing.functions.ts"
}, (opts) => openBillingPortal.__executeServer(opts));
const openBillingPortal = createServerFn({
  method: "GET"
}).handler(openBillingPortal_createServerFn_handler, async () => {
  const user = await requireAppUser();
  const db = getDb();
  const [org] = await db.select().from(organizations).where(eq(organizations.id, user.organizationId)).limit(1);
  if (!org?.stripeCustomerId) throw new Error("NO_STRIPE_CUSTOMER");
  const {
    appUrl
  } = getServerConfig();
  const url = await createBillingPortalSession(org.stripeCustomerId, `${appUrl}/app/settings`);
  if (!url) throw new Error("STRIPE_NOT_CONFIGURED");
  return {
    url
  };
});
export {
  getBillingStatus_createServerFn_handler,
  openBillingPortal_createServerFn_handler,
  startCheckout_createServerFn_handler
};
