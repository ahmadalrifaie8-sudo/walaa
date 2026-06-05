import { createServerFn } from "@tanstack/react-start";
import { and, count, eq, gte, sql } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "@/db";
import { requireAppUser } from "@/lib/auth.server";

export const getAnalyticsReport = createServerFn({ method: "GET" })
  .inputValidator(
    z
      .object({
        days: z.number().min(7).max(90).default(30),
        branchId: z.string().uuid().optional(),
      })
      .optional(),
  )
  .handler(async ({ data }) => {
    const user = await requireAppUser();
    const db = getDb();
    const since = new Date();
    since.setDate(since.getDate() - (data?.days ?? 30));

    const conditions = [
      eq(schema.passEvents.organizationId, user.organizationId),
      gte(schema.passEvents.createdAt, since),
    ];
    if (data?.branchId) {
      conditions.push(eq(schema.passEvents.branchId, data.branchId));
    }

    const byType = await db
      .select({
        eventType: schema.passEvents.eventType,
        total: count(),
      })
      .from(schema.passEvents)
      .where(and(...conditions))
      .groupBy(schema.passEvents.eventType);

    const byDay = await db
      .select({
        day: sql<string>`date_trunc('day', ${schema.passEvents.createdAt})::date`,
        total: count(),
      })
      .from(schema.passEvents)
      .where(and(...conditions))
      .groupBy(sql`date_trunc('day', ${schema.passEvents.createdAt})::date`)
      .orderBy(sql`date_trunc('day', ${schema.passEvents.createdAt})::date`);

    return { byType, byDay };
  });

export const listCustomers = createServerFn({ method: "GET" }).handler(async () => {
  const user = await requireAppUser();
  const db = getDb();
  return db
    .select()
    .from(schema.customers)
    .where(eq(schema.customers.organizationId, user.organizationId));
});

export const exportCustomersCsv = createServerFn({ method: "GET" }).handler(async () => {
  const user = await requireAppUser();
  const db = getDb();
  const rows = await db
    .select()
    .from(schema.customers)
    .where(eq(schema.customers.organizationId, user.organizationId));

  const header = "id,displayName,phone,email,createdAt\n";
  const body = rows
    .map(
      (r) =>
        `${r.id},${r.displayName ?? ""},${r.phone ?? ""},${r.email ?? ""},${r.createdAt.toISOString()}`,
    )
    .join("\n");
  return { csv: header + body };
});
