import { P as PKPass } from "../_libs/passkit-generator.mjs";
import { n as nanoid } from "../_libs/nanoid.mjs";
import { d as getServerConfig } from "./index-CN_0SgWf.mjs";
function isAppleConfigured() {
  const { apple } = getServerConfig();
  return Boolean(
    apple.passTypeId && apple.teamId && apple.certBase64 && apple.certPassword && apple.wwdrBase64
  );
}
async function generateApplePass(campaign) {
  if (!isAppleConfigured()) return null;
  const { apple, appUrl } = getServerConfig();
  const serialNumber = `wp-${campaign.id.slice(0, 8)}-${nanoid(8)}`;
  const pass = new PKPass(
    {},
    {
      wwdr: Buffer.from(apple.wwdrBase64, "base64"),
      signerCert: Buffer.from(apple.certBase64, "base64"),
      signerKey: Buffer.from(apple.certBase64, "base64"),
      signerKeyPassphrase: apple.certPassword
    },
    {
      serialNumber,
      passTypeIdentifier: apple.passTypeId,
      teamIdentifier: apple.teamId,
      organizationName: campaign.businessName,
      description: campaign.name,
      webServiceURL: apple.webServiceUrl ?? `${appUrl}/api/wallet/apple`,
      authenticationToken: nanoid(24)
    }
  );
  pass.type = "storeCard";
  pass.primaryFields.push({
    key: "offer",
    label: "العرض",
    value: campaign.offerText
  });
  pass.secondaryFields.push({
    key: "business",
    label: "المشروع",
    value: campaign.businessName
  });
  const base64 = pass.getAsBuffer().toString("base64");
  return {
    serialNumber,
    downloadUrl: `data:application/vnd.apple.pkpass;base64,${base64}`
  };
}
function appleWalletConfigured() {
  return isAppleConfigured();
}
export {
  appleWalletConfigured as a,
  generateApplePass as g
};
