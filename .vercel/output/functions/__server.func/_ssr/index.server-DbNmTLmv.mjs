import { g as generateApplePass, a as appleWalletConfigured } from "./apple.server-D9bfb6F5.mjs";
import { n as nanoid } from "../_libs/nanoid.mjs";
import { d as getServerConfig } from "./index-CN_0SgWf.mjs";
function isGoogleConfigured() {
  const { google } = getServerConfig();
  return Boolean(google.issuerId && google.credentialsJson);
}
async function createGoogleWalletRefs(campaign) {
  if (!isGoogleConfigured()) return null;
  const { google, appUrl } = getServerConfig();
  const classId = `${google.issuerId}.walaapass_${campaign.id.replace(/-/g, "_")}`;
  const objectId = `${google.issuerId}.customer_${nanoid(10)}`;
  const saveUrl = `${appUrl}/p/${campaign.slug}?wallet=google&objectId=${encodeURIComponent(objectId)}`;
  return { classId, objectId, saveUrl };
}
function googleWalletConfigured() {
  return isGoogleConfigured();
}
async function publishCampaignToWallets(campaign) {
  const apple = await generateApplePass(campaign);
  const google = await createGoogleWalletRefs(campaign);
  return {
    appleSerialNumber: apple?.serialNumber ?? null,
    googleObjectId: google?.objectId ?? null,
    googleClassId: google?.classId ?? null,
    appleDownloadUrl: apple?.downloadUrl ?? null,
    googleSaveUrl: google?.saveUrl ?? null
  };
}
function getWalletAvailability() {
  return {
    apple: appleWalletConfigured(),
    google: googleWalletConfigured()
  };
}
export {
  getWalletAvailability as g,
  publishCampaignToWallets as p
};
