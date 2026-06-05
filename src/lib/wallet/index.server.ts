import type { schema } from "@/db";
import { generateApplePass, appleWalletConfigured } from "./apple.server";
import { createGoogleWalletRefs, googleWalletConfigured } from "./google.server";

type Campaign = typeof schema.campaigns.$inferSelect;

export async function publishCampaignToWallets(campaign: Campaign) {
  const apple = await generateApplePass(campaign);
  const google = await createGoogleWalletRefs(campaign);

  return {
    appleSerialNumber: apple?.serialNumber ?? null,
    googleObjectId: google?.objectId ?? null,
    googleClassId: google?.classId ?? null,
    appleDownloadUrl: apple?.downloadUrl ?? null,
    googleSaveUrl: google?.saveUrl ?? null,
  };
}

export function getWalletAvailability() {
  return {
    apple: appleWalletConfigured(),
    google: googleWalletConfigured(),
  };
}
