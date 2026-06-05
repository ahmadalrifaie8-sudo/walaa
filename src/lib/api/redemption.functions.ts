import { createServerFn } from "@tanstack/react-start";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { nanoid } from "nanoid";

import { getDb, schema } from "@/db";
import { requireAppUser } from "@/lib/auth.server";

export const redeemCustomerPass = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      customerPassId: z.string().uuid(),
      branchId: z.string().uuid().optional(),
      action: z.enum(["point", "stamp", "coupon"]),
      idempotencyKey: z.string().optional(),
    }),
  )
  .handler(async ({ data }) => {
    const user = await requireAppUser();
    if (
      user.role === "staff" &&
      user.branchId &&
      data.branchId &&
      user.branchId !== data.branchId
    ) {
      throw new Error("BRANCH_FORBIDDEN");
    }

    const db = getDb();
    const pass = await db.query.customerPasses.findFirst({
      where: eq(schema.customerPasses.id, data.customerPassId),
    });
    if (!pass) throw new Error("NOT_FOUND");

    const campaign = await db.query.campaigns.findFirst({
      where: eq(schema.campaigns.id, pass.campaignId),
    });
    if (!campaign || campaign.organizationId !== user.organizationId) {
      throw new Error("FORBIDDEN");
    }

    const key = data.idempotencyKey ?? nanoid();
    const existing = await db.query.redemptions.findFirst({
      where: eq(schema.redemptions.idempotencyKey, key),
    });
    if (existing) {
      return { ok: true, duplicate: true };
    }

    let pointsDelta = 0;
    let stampsDelta = 0;
    let couponRedeemed = false;

    if (data.action === "point") pointsDelta = 1;
    if (data.action === "stamp") stampsDelta = 1;
    if (data.action === "coupon") couponRedeemed = true;

    await db.insert(schema.redemptions).values({
      customerPassId: pass.id,
      staffUserId: user.id,
      branchId: data.branchId ?? user.branchId,
      idempotencyKey: key,
      pointsDelta,
      stampsDelta,
      couponRedeemed,
    });

    await db
      .update(schema.customerPasses)
      .set({
        pointsBalance: pass.pointsBalance + pointsDelta,
        stampsCount: pass.stampsCount + stampsDelta,
      })
      .where(eq(schema.customerPasses.id, pass.id));

    await db.insert(schema.passEvents).values({
      organizationId: user.organizationId,
      campaignId: campaign.id,
      customerPassId: pass.id,
      branchId: data.branchId ?? user.branchId,
      eventType: "redeem",
      metadata: { action: data.action },
    });

    return { ok: true, duplicate: false };
  });

export const resolvePassByQr = createServerFn({ method: "POST" })
  .inputValidator(z.object({ payload: z.string().min(1) }))
  .handler(async ({ data }) => {
    const user = await requireAppUser();
    const db = getDb();

    const pass = await db.query.customerPasses.findFirst({
      where: eq(schema.customerPasses.id, data.payload),
    });
    if (!pass) return null;

    const campaign = await db.query.campaigns.findFirst({
      where: and(
        eq(schema.campaigns.id, pass.campaignId),
        eq(schema.campaigns.organizationId, user.organizationId),
      ),
    });
    if (!campaign) return null;

    return { pass, campaign };
  });

export const listBranches = createServerFn({ method: "GET" }).handler(async () => {
  const user = await requireAppUser();
  const db = getDb();
  return db
    .select()
    .from(schema.branches)
    .where(eq(schema.branches.organizationId, user.organizationId));
});

export const createBranch = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().min(1),
      city: z.string().optional(),
    }),
  )
  .handler(async ({ data }) => {
    const user = await requireAppUser();
    const db = getDb();
    const [row] = await db
      .insert(schema.branches)
      .values({
        organizationId: user.organizationId,
        name: data.name,
        city: data.city,
      })
      .returning();
    return row;
  });
