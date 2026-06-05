import { c as createServerRpc } from "./createServerRpc-DcXu2RyM.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import { Q as QRCode } from "../_libs/qrcode.mjs";
import { d as getServerConfig, g as getDb, c as campaigns, b as passEvents, a as customers, e as customerPasses, p as passes } from "./index-CN_0SgWf.mjs";
import { g as getWalletAvailability } from "./index.server-DbNmTLmv.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
import "../_libs/passkit-generator.mjs";
import { o as objectType, s as stringType, e as enumType } from "../_libs/zod.mjs";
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
import "../_libs/dijkstrajs.mjs";
import "fs";
import "../_libs/pngjs.mjs";
import "zlib";
import "assert";
import "buffer";
import "node:process";
import "./apple.server-D9bfb6F5.mjs";
import "../_libs/nanoid.mjs";
import "node:crypto";
import "path";
import "os";
import "net";
import "tls";
import "perf_hooks";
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
const getWalletStatus_createServerFn_handler = createServerRpc({
  id: "5599e38bb9fc428ccfcd692806ea43fcd10a0abd5c98d07eb723340aa4946dcc",
  name: "getWalletStatus",
  filename: "src/lib/api/wallet.functions.ts"
}, (opts) => getWalletStatus.__executeServer(opts));
const getWalletStatus = createServerFn({
  method: "GET"
}).handler(getWalletStatus_createServerFn_handler, async () => {
  return getWalletAvailability();
});
const getCampaignQr_createServerFn_handler = createServerRpc({
  id: "b369ff374110f6a9f583caf667e323efdc455233d8e6520b22f02f3f537ed737",
  name: "getCampaignQr",
  filename: "src/lib/api/wallet.functions.ts"
}, (opts) => getCampaignQr.__executeServer(opts));
const getCampaignQr = createServerFn({
  method: "GET"
}).inputValidator(objectType({
  slug: stringType(),
  branchId: stringType().uuid().optional()
})).handler(getCampaignQr_createServerFn_handler, async ({
  data
}) => {
  const {
    appUrl
  } = getServerConfig();
  const url = new URL(`${appUrl}/p/${data.slug}`);
  if (data.branchId) url.searchParams.set("branch", data.branchId);
  const dataUrl = await QRCode.toDataURL(url.toString(), {
    margin: 1,
    width: 320
  });
  return {
    url: url.toString(),
    qrDataUrl: dataUrl
  };
});
const trackPassEvent_createServerFn_handler = createServerRpc({
  id: "4c48eeeccff68a359e304a3fa11edf3cb7baf61f309f70fc797fef2c653e5f4f",
  name: "trackPassEvent",
  filename: "src/lib/api/wallet.functions.ts"
}, (opts) => trackPassEvent.__executeServer(opts));
const trackPassEvent = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  slug: stringType(),
  eventType: enumType(["view", "install"]),
  branchId: stringType().uuid().optional()
})).handler(trackPassEvent_createServerFn_handler, async ({
  data
}) => {
  const db = getDb();
  const campaign = await db.query.campaigns.findFirst({
    where: eq(campaigns.slug, data.slug)
  });
  if (!campaign) return {
    ok: false
  };
  await db.insert(passEvents).values({
    organizationId: campaign.organizationId,
    campaignId: campaign.id,
    branchId: data.branchId ?? null,
    eventType: data.eventType
  });
  return {
    ok: true
  };
});
const claimCustomerPass_createServerFn_handler = createServerRpc({
  id: "7a689b6905530205c3aa1125da752cb2e1c7e0025124503cbe044d3f52439637",
  name: "claimCustomerPass",
  filename: "src/lib/api/wallet.functions.ts"
}, (opts) => claimCustomerPass.__executeServer(opts));
const claimCustomerPass = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  slug: stringType(),
  displayName: stringType().optional(),
  phone: stringType().optional()
})).handler(claimCustomerPass_createServerFn_handler, async ({
  data
}) => {
  const db = getDb();
  const campaign = await db.query.campaigns.findFirst({
    where: eq(campaigns.slug, data.slug)
  });
  if (!campaign || campaign.status !== "published") {
    throw new Error("NOT_FOUND");
  }
  let customer = await db.query.customers.findFirst({
    where: eq(customers.organizationId, campaign.organizationId)
  });
  if (!customer) {
    const [created] = await db.insert(customers).values({
      organizationId: campaign.organizationId,
      displayName: data.displayName ?? "عميل",
      phone: data.phone
    }).returning();
    customer = created;
  }
  const [customerPass] = await db.insert(customerPasses).values({
    customerId: customer.id,
    campaignId: campaign.id
  }).returning();
  const passRow = await db.query.passes.findFirst({
    where: eq(passes.campaignId, campaign.id)
  });
  return {
    customerPassId: customerPass.id,
    appleSerialNumber: passRow?.appleSerialNumber ?? null,
    googleObjectId: passRow?.googleObjectId ?? null
  };
});
export {
  claimCustomerPass_createServerFn_handler,
  getCampaignQr_createServerFn_handler,
  getWalletStatus_createServerFn_handler,
  trackPassEvent_createServerFn_handler
};
