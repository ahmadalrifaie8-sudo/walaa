import { c as createSsrRpc } from "./router-BFw4I9MF.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import { o as objectType, s as stringType, e as enumType } from "../_libs/zod.mjs";
const redeemCustomerPass = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  customerPassId: stringType().uuid(),
  branchId: stringType().uuid().optional(),
  action: enumType(["point", "stamp", "coupon"]),
  idempotencyKey: stringType().optional()
})).handler(createSsrRpc("bb2950e620de4a1438536cd4fec87eac0327e9c4845ed558957dab1ff782753f"));
const resolvePassByQr = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  payload: stringType().min(1)
})).handler(createSsrRpc("613ba93506bcc049e127db9463c1fcc1f975a495d3076d3eb96b5cc7f14c679a"));
const listBranches = createServerFn({
  method: "GET"
}).handler(createSsrRpc("80fdff6c7817e1fb02694cfab3ab62467b80b449776a45d8bf03166dfe21331d"));
const createBranch = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  name: stringType().min(1),
  city: stringType().optional()
})).handler(createSsrRpc("772bd246d10d7e67b26aee431f9704853f2680be0e5b0fa07ee1fc1be711dea7"));
export {
  redeemCustomerPass as a,
  createBranch as c,
  listBranches as l,
  resolvePassByQr as r
};
