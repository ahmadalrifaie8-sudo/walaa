import { createServerFn } from "@tanstack/react-start";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "@/db";
import { requireAppUser } from "@/lib/auth.server";
import { getServerConfig } from "@/lib/config.server";
import {
  createBillingPortalSession,
  createCheckoutSession,
  stripeConfigured,
} from "@/lib/billing/stripe.server";

export const getBillingStatus = createServerFn({ method: "GET" }).handler(async () => {
  return { stripe: stripeConfigured() };
});

export const startCheckout = createServerFn({ method: "POST" })
  .inputValidator(z.object({ plan: z.enum(["starter", "growth", "enterprise"]) }))
  .handler(async ({ data }) => {
    const user = await requireAppUser();
    const { appUrl } = getServerConfig();
    const url = await createCheckoutSession({
      organizationId: user.organizationId,
      customerEmail: user.email,
      plan: data.plan,
      successUrl: `${appUrl}/app/settings?billing=success`,
      cancelUrl: `${appUrl}/app/settings?billing=cancel`,
    });
    if (!url) throw new Error("STRIPE_NOT_CONFIGURED");
    return { url };
  });

export const openBillingPortal = createServerFn({ method: "GET" }).handler(async () => {
  const user = await requireAppUser();
  const db = getDb();
  const [org] = await db
    .select()
    .from(schema.organizations)
    .where(eq(schema.organizations.id, user.organizationId))
    .limit(1);
  if (!org?.stripeCustomerId) throw new Error("NO_STRIPE_CUSTOMER");
  const { appUrl } = getServerConfig();
  const url = await createBillingPortalSession(org.stripeCustomerId, `${appUrl}/app/settings`);
  if (!url) throw new Error("STRIPE_NOT_CONFIGURED");
  return { url };
});
