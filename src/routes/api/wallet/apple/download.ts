import { createFileRoute } from "@tanstack/react-router";
import { eq } from "drizzle-orm";

import { getDb, schema } from "@/db";
import { generateApplePass } from "@/lib/wallet/apple.server";

export const Route = createFileRoute("/api/wallet/apple/download")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const serial = url.searchParams.get("serial");
        if (!serial) return new Response("Missing serial", { status: 400 });

        const db = getDb();
        const [pass] = await db
          .select()
          .from(schema.passes)
          .where(eq(schema.passes.appleSerialNumber, serial))
          .limit(1);
        if (!pass) return new Response("Not found", { status: 404 });

        const [campaign] = await db
          .select()
          .from(schema.campaigns)
          .where(eq(schema.campaigns.id, pass.campaignId))
          .limit(1);
        if (!campaign) return new Response("Not found", { status: 404 });

        const apple = await generateApplePass(campaign);
        if (!apple?.downloadUrl?.startsWith("data:")) {
          return new Response("Apple Wallet not configured", { status: 501 });
        }

        const base64 = apple.downloadUrl.split(",")[1];
        const buffer = Buffer.from(base64, "base64");
        return new Response(buffer, {
          headers: {
            "content-type": "application/vnd.apple.pkpass",
            "content-disposition": `attachment; filename="${serial}.pkpass"`,
          },
        });
      },
    },
  },
  component: () => null,
});
