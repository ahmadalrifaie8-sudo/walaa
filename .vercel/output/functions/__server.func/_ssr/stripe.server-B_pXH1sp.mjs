import { S as Stripe } from "../_libs/stripe.mjs";
import { d as getServerConfig } from "./index-CN_0SgWf.mjs";
const PLAN_PRICE_ENV = {
  starter: process.env.STRIPE_PRICE_STARTER,
  growth: process.env.STRIPE_PRICE_GROWTH,
  enterprise: process.env.STRIPE_PRICE_ENTERPRISE
};
function getStripe() {
  const key = getServerConfig().stripeSecretKey;
  if (!key) return null;
  return new Stripe(key);
}
function stripeConfigured() {
  return Boolean(getServerConfig().stripeSecretKey);
}
async function createCheckoutSession(params) {
  const stripe = getStripe();
  const priceId = PLAN_PRICE_ENV[params.plan];
  if (!stripe || !priceId) return null;
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: params.customerEmail,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    metadata: {
      organizationId: params.organizationId,
      plan: params.plan
    }
  });
  return session.url;
}
async function createBillingPortalSession(stripeCustomerId, returnUrl) {
  const stripe = getStripe();
  if (!stripe) return null;
  const session = await stripe.billingPortal.sessions.create({
    customer: stripeCustomerId,
    return_url: returnUrl
  });
  return session.url;
}
export {
  createBillingPortalSession as a,
  createCheckoutSession as c,
  getStripe as g,
  stripeConfigured as s
};
