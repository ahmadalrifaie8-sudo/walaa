import { nanoid } from "nanoid";
import { google } from "googleapis";
import jwt from "jsonwebtoken";

import { getServerConfig } from "@/lib/config.server";
import type { schema } from "@/db";

type Campaign = typeof schema.campaigns.$inferSelect;

function isGoogleConfigured(): boolean {
  const { google } = getServerConfig();
  return Boolean(google.issuerId && google.credentialsJson);
}

async function getGoogleAuthClient() {
  const { google: googleConfig } = getServerConfig();
  if (!googleConfig.credentialsJson) {
    throw new Error("Google credentials not configured");
  }

  const credentials = JSON.parse(googleConfig.credentialsJson);
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/wallet_object.issuer"],
  });

  return auth;
}

async function createOrUpdatePassClass(
  campaign: Campaign,
  classId: string,
): Promise<void> {
  try {
    const auth = await getGoogleAuthClient();
    const client = await auth.getClient();
    const walletobjects = google.walletobjects({ version: "v1", auth: client as any });

    const classPayload = {
      id: classId,
      issuerName: campaign.businessName,
      reviewStatus: "UNDER_REVIEW",
      hexBackgroundColor: "#1a1a2e",
      logo: {
        sourceUri: {
          uri: campaign.logoUrl || "https://walaapass.com/logo.png",
        },
        contentDescription: {
          defaultValue: {
            language: "ar",
            value: campaign.businessName,
          },
        },
      },
      cardTitle: {
        defaultValue: {
          language: "ar",
          value: campaign.businessName,
        },
      },
      header: {
        defaultValue: {
          language: "ar",
          value: campaign.offerText,
        },
      },
      textModulesData: [
        {
          header: "العرض",
          body: campaign.offerText,
          id: "offer",
        },
      ],
    };

    // Try to get existing class
    try {
      await walletobjects.genericclass.get({ resourceId: classId });
      // Update if exists
      await walletobjects.genericclass.update({
        resourceId: classId,
        requestBody: classPayload,
      });
    } catch {
      // Create if doesn't exist
      await walletobjects.genericclass.insert({
        requestBody: classPayload,
      });
    }
  } catch (error) {
    console.error("Error creating/updating Google Wallet pass class:", error);
    // Don't throw - allow pass to continue with generic class
  }
}

function createJwtToken(classId: string, objectId: string): string {
  const { google: googleConfig } = getServerConfig();
  if (!googleConfig.credentialsJson) {
    throw new Error("Google credentials not configured");
  }

  const credentials = JSON.parse(googleConfig.credentialsJson);

  const objectPayload = {
    id: objectId,
    classId: classId,
    state: "ACTIVE",
    heroImage: {
      sourceUri: {
        uri: "https://walaapass.com/hero.png",
      },
    },
    barcode: {
      type: "QR_CODE",
      value: objectId,
    },
  };

  const claims = {
    iss: credentials.client_email,
    aud: "google",
    origins: [],
    typ: "savetowallet",
    payload: {
      genericObjects: [objectPayload],
    },
  };

  // Sign JWT with RS256 using service account private key
  const token = jwt.sign(claims, credentials.private_key, {
    algorithm: "RS256",
    noTimestamp: true,
  });

  return token;
}

export async function createGoogleWalletRefs(campaign: Campaign): Promise<{
  classId: string;
  objectId: string;
  saveUrl: string | null;
} | null> {
  if (!isGoogleConfigured()) return null;

  const { google: googleConfig } = getServerConfig();
  const classId = `${googleConfig.issuerId}.walaapass_${campaign.id.replace(/-/g, "_")}`;
  const objectId = `${googleConfig.issuerId}.customer_${nanoid(10)}`;

  try {
    // Create or update the pass class
    await createOrUpdatePassClass(campaign, classId);

    // Create JWT token for save URL
    const jwtToken = createJwtToken(classId, objectId);
    const saveUrl = `https://pay.google.com/gp/v/save/${jwtToken}`;

    return { classId, objectId, saveUrl };
  } catch (error) {
    console.error("Error creating Google Wallet refs:", error);
    // Fallback to placeholder URL if API fails
    return {
      classId,
      objectId,
      saveUrl: `https://pay.google.com/gp/v/save/${objectId}`,
    };
  }
}

export function googleWalletConfigured(): boolean {
  return isGoogleConfigured();
}
