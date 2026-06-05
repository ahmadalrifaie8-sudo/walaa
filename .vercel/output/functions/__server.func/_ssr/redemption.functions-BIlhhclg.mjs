import { c as createServerRpc } from "./createServerRpc-DcXu2RyM.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import { n as nanoid } from "../_libs/nanoid.mjs";
import { g as getDb, e as customerPasses, c as campaigns, r as redemptions, b as passEvents, f as branches } from "./index-CN_0SgWf.mjs";
import { r as requireAppUser } from "./auth.server-BKcu_Us5.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
import "../_libs/clerk__backend.mjs";
import { o as objectType, s as stringType, e as enumType } from "../_libs/zod.mjs";
import { e as eq, a as and } from "../_libs/drizzle-orm.mjs";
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
import "node:crypto";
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
const redeemCustomerPass_createServerFn_handler = createServerRpc({
  id: "bb2950e620de4a1438536cd4fec87eac0327e9c4845ed558957dab1ff782753f",
  name: "redeemCustomerPass",
  filename: "src/lib/api/redemption.functions.ts"
}, (opts) => redeemCustomerPass.__executeServer(opts));
const redeemCustomerPass = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  customerPassId: stringType().uuid(),
  branchId: stringType().uuid().optional(),
  action: enumType(["point", "stamp", "coupon"]),
  idempotencyKey: stringType().optional()
})).handler(redeemCustomerPass_createServerFn_handler, async ({
  data
}) => {
  const user = await requireAppUser();
  if (user.role === "staff" && user.branchId && data.branchId && user.branchId !== data.branchId) {
    throw new Error("BRANCH_FORBIDDEN");
  }
  const db = getDb();
  const pass = await db.query.customerPasses.findFirst({
    where: eq(customerPasses.id, data.customerPassId)
  });
  if (!pass) throw new Error("NOT_FOUND");
  const campaign = await db.query.campaigns.findFirst({
    where: eq(campaigns.id, pass.campaignId)
  });
  if (!campaign || campaign.organizationId !== user.organizationId) {
    throw new Error("FORBIDDEN");
  }
  const key = data.idempotencyKey ?? nanoid();
  const existing = await db.query.redemptions.findFirst({
    where: eq(redemptions.idempotencyKey, key)
  });
  if (existing) {
    return {
      ok: true,
      duplicate: true
    };
  }
  let pointsDelta = 0;
  let stampsDelta = 0;
  let couponRedeemed = false;
  if (data.action === "point") pointsDelta = 1;
  if (data.action === "stamp") stampsDelta = 1;
  if (data.action === "coupon") couponRedeemed = true;
  await db.insert(redemptions).values({
    customerPassId: pass.id,
    staffUserId: user.id,
    branchId: data.branchId ?? user.branchId,
    idempotencyKey: key,
    pointsDelta,
    stampsDelta,
    couponRedeemed
  });
  await db.update(customerPasses).set({
    pointsBalance: pass.pointsBalance + pointsDelta,
    stampsCount: pass.stampsCount + stampsDelta
  }).where(eq(customerPasses.id, pass.id));
  await db.insert(passEvents).values({
    organizationId: user.organizationId,
    campaignId: campaign.id,
    customerPassId: pass.id,
    branchId: data.branchId ?? user.branchId,
    eventType: "redeem",
    metadata: {
      action: data.action
    }
  });
  return {
    ok: true,
    duplicate: false
  };
});
const resolvePassByQr_createServerFn_handler = createServerRpc({
  id: "613ba93506bcc049e127db9463c1fcc1f975a495d3076d3eb96b5cc7f14c679a",
  name: "resolvePassByQr",
  filename: "src/lib/api/redemption.functions.ts"
}, (opts) => resolvePassByQr.__executeServer(opts));
const resolvePassByQr = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  payload: stringType().min(1)
})).handler(resolvePassByQr_createServerFn_handler, async ({
  data
}) => {
  const user = await requireAppUser();
  const db = getDb();
  const pass = await db.query.customerPasses.findFirst({
    where: eq(customerPasses.id, data.payload)
  });
  if (!pass) return null;
  const campaign = await db.query.campaigns.findFirst({
    where: and(eq(campaigns.id, pass.campaignId), eq(campaigns.organizationId, user.organizationId))
  });
  if (!campaign) return null;
  return {
    pass,
    campaign
  };
});
const listBranches_createServerFn_handler = createServerRpc({
  id: "80fdff6c7817e1fb02694cfab3ab62467b80b449776a45d8bf03166dfe21331d",
  name: "listBranches",
  filename: "src/lib/api/redemption.functions.ts"
}, (opts) => listBranches.__executeServer(opts));
const listBranches = createServerFn({
  method: "GET"
}).handler(listBranches_createServerFn_handler, async () => {
  const user = await requireAppUser();
  const db = getDb();
  return db.select().from(branches).where(eq(branches.organizationId, user.organizationId));
});
const createBranch_createServerFn_handler = createServerRpc({
  id: "772bd246d10d7e67b26aee431f9704853f2680be0e5b0fa07ee1fc1be711dea7",
  name: "createBranch",
  filename: "src/lib/api/redemption.functions.ts"
}, (opts) => createBranch.__executeServer(opts));
const createBranch = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  name: stringType().min(1),
  city: stringType().optional()
})).handler(createBranch_createServerFn_handler, async ({
  data
}) => {
  const user = await requireAppUser();
  const db = getDb();
  const [row] = await db.insert(branches).values({
    organizationId: user.organizationId,
    name: data.name,
    city: data.city
  }).returning();
  return row;
});
export {
  createBranch_createServerFn_handler,
  listBranches_createServerFn_handler,
  redeemCustomerPass_createServerFn_handler,
  resolvePassByQr_createServerFn_handler
};
