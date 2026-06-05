import { createFileRoute } from "@tanstack/react-router";
import { and, eq, isNotNull, lt } from "drizzle-orm";

import { getDb, schema } from "@/db";
import { getServerConfig } from "@/lib/config.server";

export const Route = createFileRoute("/api/cron/expire-campaigns")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const authHeader = request.headers.get("authorization");
        const secret = getServerConfig().cronSecret;
        if (!secret || authHeader !== `Bearer ${secret}`) {
          return new Response("Unauthorized", { status: 401 });
        }

        const db = getDb();
        const now = new Date();
        const updated = await db
          .update(schema.campaigns)
          .set({ status: "archived", updatedAt: now })
          .where(
            and(
              isNotNull(schema.campaigns.expiresAt),
              lt(schema.campaigns.expiresAt, now),
              eq(schema.campaigns.status, "published"),
            ),
          )
          .returning({ id: schema.campaigns.id });

        return new Response(JSON.stringify({ archived: updated.length }), {
          headers: { "content-type": "application/json" },
        });
      },
    },
  },
  component: () => null,
});
