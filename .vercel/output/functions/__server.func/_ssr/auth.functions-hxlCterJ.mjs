import { c as createServerRpc } from "./createServerRpc-DcXu2RyM.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import { a as auth, e as ensureAppUserForClerk } from "./auth.server-BKcu_Us5.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
import "../_libs/clerk__backend.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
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
import "./index-CN_0SgWf.mjs";
import "node:process";
import "../_libs/drizzle-orm.mjs";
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
const syncAppUser_createServerFn_handler = createServerRpc({
  id: "34e39d9be91beec458ae792b6c6d94a1109bf361c47c2603d45c367ef8137670",
  name: "syncAppUser",
  filename: "src/lib/api/auth.functions.ts"
}, (opts) => syncAppUser.__executeServer(opts));
const syncAppUser = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  businessName: stringType().optional()
}).optional()).handler(syncAppUser_createServerFn_handler, async ({
  data
}) => {
  const {
    userId,
    sessionClaims
  } = await auth();
  if (!userId) {
    throw new Error("UNAUTHORIZED");
  }
  const email = sessionClaims?.email ?? sessionClaims?.primary_email_address ?? "user@walaapass.com";
  return ensureAppUserForClerk(userId, email, data?.businessName);
});
const getCurrentAppUser_createServerFn_handler = createServerRpc({
  id: "7eaf963c01e1e5e016900ef7283f85cf4520ee6dd25287266df929eaef52e747",
  name: "getCurrentAppUser",
  filename: "src/lib/api/auth.functions.ts"
}, (opts) => getCurrentAppUser.__executeServer(opts));
const getCurrentAppUser = createServerFn({
  method: "GET"
}).handler(getCurrentAppUser_createServerFn_handler, async () => {
  const {
    userId,
    sessionClaims
  } = await auth();
  if (!userId) return null;
  const email = sessionClaims?.email ?? sessionClaims?.primary_email_address ?? "user@walaapass.com";
  return ensureAppUserForClerk(userId, email);
});
export {
  getCurrentAppUser_createServerFn_handler,
  syncAppUser_createServerFn_handler
};
