import { PKPass } from "passkit-generator";
import { nanoid } from "nanoid";

import { getServerConfig } from "@/lib/config.server";
import type { schema } from "@/db";

type Campaign = typeof schema.campaigns.$inferSelect;

function isAppleConfigured(): boolean {
  const { apple } = getServerConfig();
  return Boolean(
    apple.passTypeId && apple.teamId && apple.certBase64 && apple.certPassword && apple.wwdrBase64,
  );
}

export async function generateApplePass(campaign: Campaign): Promise<{
  serialNumber: string;
  downloadUrl: string | null;
} | null> {
  if (!isAppleConfigured()) return null;

  const { apple, appUrl } = getServerConfig();
  const serialNumber = `wp-${campaign.id.slice(0, 8)}-${nanoid(8)}`;

  const pass = new PKPass(
    {},
    {
      wwdr: Buffer.from(apple.wwdrBase64!, "base64"),
      signerCert: Buffer.from(apple.certBase64!, "base64"),
      signerKey: Buffer.from(apple.certBase64!, "base64"),
      signerKeyPassphrase: apple.certPassword!,
    },
    {
      serialNumber,
      passTypeIdentifier: apple.passTypeId!,
      teamIdentifier: apple.teamId!,
      organizationName: campaign.businessName,
      description: campaign.name,
      webServiceURL: apple.webServiceUrl ?? `${appUrl}/api/wallet/apple`,
      authenticationToken: nanoid(24),
    },
  );

  pass.type = "storeCard";
  pass.primaryFields.push({
    key: "offer",
    label: "العرض",
    value: campaign.offerText,
  });
  pass.secondaryFields.push({
    key: "business",
    label: "المشروع",
    value: campaign.businessName,
  });

  const base64 = pass.getAsBuffer().toString("base64");

  return {
    serialNumber,
    downloadUrl: `data:application/vnd.apple.pkpass;base64,${base64}`,
  };
}

export function appleWalletConfigured(): boolean {
  return isAppleConfigured();
}
