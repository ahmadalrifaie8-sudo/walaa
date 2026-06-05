import { createServerFn } from "@tanstack/react-start";
import { put } from "@vercel/blob";
import { and, count, desc, eq } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "@/db";
import { requireAppUser } from "@/lib/auth.server";
import { getPlanLimits } from "@/lib/plans";
import { publishCampaignToWallets } from "@/lib/wallet/index.server";

const campaignInput = z.object({
  name: z.string().min(1),
  businessType: z.string().min(1),
  businessName: z.string().min(1),
  cardType: z.enum(["coupon", "points", "stamps", "vip", "gift"]),
  theme: z.enum(["blue", "gold", "purple", "green", "black"]),
  offerText: z.string().min(1),
  logoUrl: z.string().url().optional().nullable(),
});

export const listCampaigns = createServerFn({ method: "GET" }).handler(async () => {
  const user = await requireAppUser();
  const db = getDb();
  return db.query.campaigns.findMany({
    where: eq(schema.campaigns.organizationId, user.organizationId),
    orderBy: [desc(schema.campaigns.createdAt)],
  });
});

export const getCampaignById = createServerFn({ method: "GET" })
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data }) => {
    const user = await requireAppUser();
    const db = getDb();

    return db.query.campaigns.findFirst({
      where: and(
        eq(schema.campaigns.id, data.id),
        eq(schema.campaigns.organizationId, user.organizationId),
      ),
    });
  });

export const createCampaign = createServerFn({ method: "POST" })
  .inputValidator(campaignInput)
  .handler(async ({ data }) => {
    const user = await requireAppUser();
    const db = getDb();
    const limits = getPlanLimits(user.planTier);

    const [{ value: total }] = await db
      .select({ value: count() })
      .from(schema.campaigns)
      .where(eq(schema.campaigns.organizationId, user.organizationId));

    if (Number(total) >= limits.campaigns) {
      throw new Error("PLAN_LIMIT_CAMPAIGNS");
    }

    const slugBase = data.name
      .toLowerCase()
      .replace(/[^\w\u0600-\u06FF]+/g, "-")
      .slice(0, 40);
    const slug = `${slugBase}-${Date.now().toString(36).slice(-4)}`;

    const [row] = await db
      .insert(schema.campaigns)
      .values({
        organizationId: user.organizationId,
        slug,
        name: data.name,
        businessType: data.businessType,
        businessName: data.businessName,
        cardType: data.cardType,
        theme: data.theme,
        offerText: data.offerText,
        logoUrl: data.logoUrl ?? null,
        status: "draft",
      })
      .returning();

    return row;
  });

export const updateCampaign = createServerFn({ method: "POST" })
  .inputValidator(
    campaignInput.extend({
      id: z.string().uuid(),
    }),
  )
  .handler(async ({ data }) => {
    const user = await requireAppUser();
    const db = getDb();

    const [row] = await db
      .update(schema.campaigns)
      .set({
        name: data.name,
        businessType: data.businessType,
        businessName: data.businessName,
        cardType: data.cardType,
        theme: data.theme,
        offerText: data.offerText,
        logoUrl: data.logoUrl ?? null,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(schema.campaigns.id, data.id),
          eq(schema.campaigns.organizationId, user.organizationId),
        ),
      )
      .returning();

    if (!row) throw new Error("NOT_FOUND");
    return row;
  });

export const publishCampaign = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data }) => {
    const user = await requireAppUser();
    const db = getDb();

    const campaign = await db.query.campaigns.findFirst({
      where: and(
        eq(schema.campaigns.id, data.id),
        eq(schema.campaigns.organizationId, user.organizationId),
      ),
    });
    if (!campaign) throw new Error("NOT_FOUND");

    const walletIds = await publishCampaignToWallets(campaign);

    const [row] = await db
      .update(schema.campaigns)
      .set({
        status: "published",
        publishedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(schema.campaigns.id, data.id))
      .returning();

    await db.insert(schema.passes).values({
      campaignId: data.id,
      appleSerialNumber: walletIds.appleSerialNumber,
      googleObjectId: walletIds.googleObjectId,
      googleClassId: walletIds.googleClassId,
    });

    return row;
  });

export const getPublicCampaign = createServerFn({ method: "GET" })
  .inputValidator(z.object({ slug: z.string().min(1) }))
  .handler(async ({ data }) => {
    const db = getDb();
    const campaign = await db.query.campaigns.findFirst({
      where: and(eq(schema.campaigns.slug, data.slug), eq(schema.campaigns.status, "published")),
    });
    if (!campaign) return null;
    return campaign;
  });

export const uploadCampaignLogo = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      filename: z.string(),
      base64: z.string(),
      contentType: z.string(),
    }),
  )
  .handler(async ({ data }) => {
    await requireAppUser();
    const token = process.env.BLOB_READ_WRITE_TOKEN;
    if (!token) {
      throw new Error("BLOB_NOT_CONFIGURED");
    }
    const buffer = Buffer.from(data.base64, "base64");
    const blob = await put(data.filename, buffer, {
      access: "public",
      token,
      contentType: data.contentType,
    });
    return { url: blob.url };
  });

export const getDashboardStats = createServerFn({ method: "GET" }).handler(async () => {
  const user = await requireAppUser();
  const db = getDb();

  const [campaignsCount] = await db
    .select({ value: count() })
    .from(schema.campaigns)
    .where(eq(schema.campaigns.organizationId, user.organizationId));

  const [customersCount] = await db
    .select({ value: count() })
    .from(schema.customers)
    .where(eq(schema.customers.organizationId, user.organizationId));

  const [eventsCount] = await db
    .select({ value: count() })
    .from(schema.passEvents)
    .where(eq(schema.passEvents.organizationId, user.organizationId));

  const recentEvents = await db.query.passEvents.findMany({
    where: eq(schema.passEvents.organizationId, user.organizationId),
    orderBy: [desc(schema.passEvents.createdAt)],
    limit: 10,
  });

  return {
    campaigns: Number(campaignsCount?.value ?? 0),
    customers: Number(customersCount?.value ?? 0),
    events: Number(eventsCount?.value ?? 0),
    recentEvents,
  };
});
