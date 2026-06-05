import { c as createServerRpc } from "./createServerRpc-DcXu2RyM.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import { g as getDb, l as leadSubmissions, d as getServerConfig } from "./index-CN_0SgWf.mjs";
import { R as Resend } from "../_libs/resend.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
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
import "node:process";
import "../_libs/drizzle-orm.mjs";
import "../_libs/postal-mime.mjs";
import "../_libs/standardwebhooks.mjs";
import "../_libs/stablelib__base64.mjs";
import "../_libs/fast-sha256.mjs";
import "fs";
import "path";
import "os";
import "net";
import "tls";
import "perf_hooks";
async function sendLeadEmail(payload) {
  const { resendApiKey, resendFromEmail } = getServerConfig();
  if (!resendApiKey) return { sent: false };
  const resend = new Resend(resendApiKey);
  await resend.emails.send({
    from: resendFromEmail,
    to: resendFromEmail,
    subject: `طلب عرض WalaaPass — ${payload.name}`,
    html: `<p>الاسم: ${payload.name}</p><p>البريد: ${payload.email}</p><p>الهاتف: ${payload.phone ?? "-"}</p><p>${payload.message ?? ""}</p>`
  });
  return { sent: true };
}
const submitLead_createServerFn_handler = createServerRpc({
  id: "ac26f9916c7bdd965311fc480dedcbec6114fdeb4d8b9ad70ef485ea13cf1d4f",
  name: "submitLead",
  filename: "src/lib/api/leads.functions.ts"
}, (opts) => submitLead.__executeServer(opts));
const submitLead = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  name: stringType().min(1),
  email: stringType().email(),
  phone: stringType().optional(),
  message: stringType().optional()
})).handler(submitLead_createServerFn_handler, async ({
  data
}) => {
  const db = getDb();
  await db.insert(leadSubmissions).values(data);
  await sendLeadEmail(data);
  return {
    ok: true
  };
});
export {
  submitLead_createServerFn_handler
};
