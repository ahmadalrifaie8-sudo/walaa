import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import * as schema from "../src/db/schema.ts";

const client = postgres(process.env.DATABASE_URL, {
  ssl: "require",
  prepare: false,
});
const db = drizzle(client, { schema });

const userId = "user_3Effyl5XiWWFY2xmDI6qMH7hWk9";

try {
  const [row] = await db
    .select({
      id: schema.users.id,
      clerkUserId: schema.users.clerkUserId,
      organizationName: schema.organizations.name,
      planTier: schema.organizations.planTier,
    })
    .from(schema.users)
    .innerJoin(schema.organizations, eq(schema.users.organizationId, schema.organizations.id))
    .where(eq(schema.users.clerkUserId, userId))
    .limit(1);
  console.log("drizzle select:", row ?? "no row");

  const [org] = await db
    .insert(schema.organizations)
    .values({ name: "Test Org", slug: `test-${Date.now()}` })
    .returning();
  console.log("insert org ok:", org.id);

  const [user] = await db
    .insert(schema.users)
    .values({
      clerkUserId: userId,
      organizationId: org.id,
      email: "test@example.com",
      role: "owner",
    })
    .returning();
  console.log("insert user ok:", user.id);

  await db.delete(schema.users).where(eq(schema.users.id, user.id));
  await db.delete(schema.organizations).where(eq(schema.organizations.id, org.id));
  console.log("cleanup ok");
} catch (e) {
  console.error("drizzle error:", e);
} finally {
  await client.end();
}
