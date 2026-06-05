import { createFileRoute } from "@tanstack/react-router";
import { eq } from "drizzle-orm";
import Stripe from "stripe";

import { getDb, schema } from "@/db";
import { getServerConfig } from "@/lib/config.server";
import { getStripe } from "@/lib/billing/stripe.server";

async function handleStripeWebhook(request: Request): Promise<Response> {
  const stripe = getStripe();
  const secret = getServerConfig().stripeWebhookSecret;
  if (!stripe || !secret) {
    return new Response("Stripe not configured", { status: 501 });
  }

  const body = await request.text();
  const sig = request.headers.get("stripe-signature");
  if (!sig) return new Response("Missing signature", { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, secret);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  const db = getDb();

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orgId = session.metadata?.organizationId;
    const plan = session.metadata?.plan as
      | "starter"
      | "growth"
      | "enterprise"
      | undefined;
    if (orgId && session.customer && plan) {
      await db
        .update(schema.organizations)
        .set({
          stripeCustomerId: String(session.customer),
          stripeSubscriptionId: session.subscription ? String(session.subscription) : null,
          planTier: plan,
          updatedAt: new Date(),
        })
        .where(eq(schema.organizations.id, orgId));
    }
  }

  if (event.type === "customer.subscription.deleted") {
    const sub = event.data.object as Stripe.Subscription;
    const customerId = String(sub.customer);
    await db
      .update(schema.organizations)
      .set({ planTier: "starter", stripeSubscriptionId: null, updatedAt: new Date() })
      .where(eq(schema.organizations.stripeCustomerId, customerId));
  }

  return new Response(JSON.stringify({ received: true }), {
    headers: { "content-type": "application/json" },
  });
}

export const Route = createFileRoute("/api/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => handleStripeWebhook(request),
    },
  },
  component: () => null,
});
