import { c as createSsrRpc } from "./router-BFw4I9MF.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import { o as objectType, s as stringType, n as numberType } from "../_libs/zod.mjs";
const getAnalyticsReport = createServerFn({
  method: "GET"
}).inputValidator(objectType({
  days: numberType().min(7).max(90).default(30),
  branchId: stringType().uuid().optional()
}).optional()).handler(createSsrRpc("724f918ee50da31b36b914d01f692d6d16b9f3b034c740b85dd4bcfdc841cdb1"));
const listCustomers = createServerFn({
  method: "GET"
}).handler(createSsrRpc("e36682e9da63821093d76434db0421b276f9a6dbdf1c03d991863f1840b714dd"));
const exportCustomersCsv = createServerFn({
  method: "GET"
}).handler(createSsrRpc("1fbe2b5df33ed471a6214d578ccbfdacc3134e5a76d62ec1f12faace63c2ef0e"));
export {
  exportCustomersCsv as e,
  getAnalyticsReport as g,
  listCustomers as l
};
