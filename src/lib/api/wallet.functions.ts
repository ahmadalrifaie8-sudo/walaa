import { createServerFn } from "@tanstack/react-start";
import { eq } from "drizzle-orm";
import { z } from "zod";
import QRCode from "qrcode";

import { getDb, schema } from "@/db";
import { getServerConfig } from "@/lib/config.server";
import { getWalletAvailability } from "@/lib/wallet/index.server";

export const getWalletStatus = createServerFn({ method: "GET" }).handler(async () => {
  return getWalletAvailability();
});

export const getCampaignQr = createServerFn({ method: "GET" })
  .inputValidator(z.object({ slug: z.string(), branchId: z.string().uuid().optional() }))
  .handler(async ({ data }) => {
    const { appUrl } = getServerConfig();
    const url = new URL(`${appUrl}/p/${data.slug}`);
    if (data.branchId) url.searchParams.set("branch", data.branchId);
    const dataUrl = await QRCode.toDataURL(url.toString(), { margin: 1, width: 320 });
    return { url: url.toString(), qrDataUrl: dataUrl };
  });

export const trackPassEvent = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      slug: z.string(),
      eventType: z.enum(["view", "install"]),
      branchId: z.string().uuid().optional(),
    }),
  )
  .handler(async ({ data }) => {
    const db = getDb();
    const campaign = await db.query.campaigns.findFirst({
      where: eq(schema.campaigns.slug, data.slug),
    });
    if (!campaign) return { ok: false };

    await db.insert(schema.passEvents).values({
      organizationId: campaign.organizationId,
      campaignId: campaign.id,
      branchId: data.branchId ?? null,
      eventType: data.eventType,
    });
    return { ok: true };
  });

export const claimCustomerPass = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      slug: z.string(),
      displayName: z.string().optional(),
      phone: z.string().optional(),
    }),
  )
  .handler(async ({ data }) => {
    const db = getDb();
    const campaign = await db.query.campaigns.findFirst({
      where: eq(schema.campaigns.slug, data.slug),
    });
    if (!campaign || campaign.status !== "published") {
      throw new Error("NOT_FOUND");
    }

    let customer = await db.query.customers.findFirst({
      where: eq(schema.customers.organizationId, campaign.organizationId),
    });

    if (!customer) {
      const [created] = await db
        .insert(schema.customers)
        .values({
          organizationId: campaign.organizationId,
          displayName: data.displayName ?? "عميل",
          phone: data.phone,
        })
        .returning();
      customer = created;
    }

    const [customerPass] = await db
      .insert(schema.customerPasses)
      .values({
        customerId: customer.id,
        campaignId: campaign.id,
      })
      .returning();

    const passRow = await db.query.passes.findFirst({
      where: eq(schema.passes.campaignId, campaign.id),
    });

    // Generate Google Wallet pass for this specific customer
    const { createGoogleWalletRefs } = await import("@/lib/wallet/google.server");
    const googleWallet = await createGoogleWalletRefs(campaign);

    return {
      customerPassId: customerPass.id,
      appleSerialNumber: passRow?.appleSerialNumber ?? null,
      googleObjectId: googleWallet?.objectId ?? null,
      googleSaveUrl: googleWallet?.saveUrl ?? null,
    };
  });
