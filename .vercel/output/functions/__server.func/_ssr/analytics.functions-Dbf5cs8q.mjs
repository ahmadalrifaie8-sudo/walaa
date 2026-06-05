import { c as createServerRpc } from "./createServerRpc-DcXu2RyM.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import { g as getDb, b as passEvents, a as customers } from "./index-CN_0SgWf.mjs";
import { r as requireAppUser } from "./auth.server-BKcu_Us5.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
import "../_libs/clerk__backend.mjs";
import { e as eq, g as gte, c as count, a as and, s as sql } from "../_libs/drizzle-orm.mjs";
import { o as objectType, s as stringType, n as numberType } from "../_libs/zod.mjs";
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
const getAnalyticsReport_createServerFn_handler = createServerRpc({
  id: "724f918ee50da31b36b914d01f692d6d16b9f3b034c740b85dd4bcfdc841cdb1",
  name: "getAnalyticsReport",
  filename: "src/lib/api/analytics.functions.ts"
}, (opts) => getAnalyticsReport.__executeServer(opts));
const getAnalyticsReport = createServerFn({
  method: "GET"
}).inputValidator(objectType({
  days: numberType().min(7).max(90).default(30),
  branchId: stringType().uuid().optional()
}).optional()).handler(getAnalyticsReport_createServerFn_handler, async ({
  data
}) => {
  const user = await requireAppUser();
  const db = getDb();
  const since = /* @__PURE__ */ new Date();
  since.setDate(since.getDate() - (data?.days ?? 30));
  const conditions = [eq(passEvents.organizationId, user.organizationId), gte(passEvents.createdAt, since)];
  if (data?.branchId) {
    conditions.push(eq(passEvents.branchId, data.branchId));
  }
  const byType = await db.select({
    eventType: passEvents.eventType,
    total: count()
  }).from(passEvents).where(and(...conditions)).groupBy(passEvents.eventType);
  const byDay = await db.select({
    day: sql`date_trunc('day', ${passEvents.createdAt})::date`,
    total: count()
  }).from(passEvents).where(and(...conditions)).groupBy(sql`date_trunc('day', ${passEvents.createdAt})::date`).orderBy(sql`date_trunc('day', ${passEvents.createdAt})::date`);
  return {
    byType,
    byDay
  };
});
const listCustomers_createServerFn_handler = createServerRpc({
  id: "e36682e9da63821093d76434db0421b276f9a6dbdf1c03d991863f1840b714dd",
  name: "listCustomers",
  filename: "src/lib/api/analytics.functions.ts"
}, (opts) => listCustomers.__executeServer(opts));
const listCustomers = createServerFn({
  method: "GET"
}).handler(listCustomers_createServerFn_handler, async () => {
  const user = await requireAppUser();
  const db = getDb();
  return db.select().from(customers).where(eq(customers.organizationId, user.organizationId));
});
const exportCustomersCsv_createServerFn_handler = createServerRpc({
  id: "1fbe2b5df33ed471a6214d578ccbfdacc3134e5a76d62ec1f12faace63c2ef0e",
  name: "exportCustomersCsv",
  filename: "src/lib/api/analytics.functions.ts"
}, (opts) => exportCustomersCsv.__executeServer(opts));
const exportCustomersCsv = createServerFn({
  method: "GET"
}).handler(exportCustomersCsv_createServerFn_handler, async () => {
  const user = await requireAppUser();
  const db = getDb();
  const rows = await db.select().from(customers).where(eq(customers.organizationId, user.organizationId));
  const header = "id,displayName,phone,email,createdAt\n";
  const body = rows.map((r) => `${r.id},${r.displayName ?? ""},${r.phone ?? ""},${r.email ?? ""},${r.createdAt.toISOString()}`).join("\n");
  return {
    csv: header + body
  };
});
export {
  exportCustomersCsv_createServerFn_handler,
  getAnalyticsReport_createServerFn_handler,
  listCustomers_createServerFn_handler
};
