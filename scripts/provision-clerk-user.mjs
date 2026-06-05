/**
 * One-off: create org + user for a Clerk ID if missing.
 * Usage: node scripts/provision-clerk-user.mjs user_xxx email@example.com
 */
import "dotenv/config";
import postgres from "postgres";

const clerkUserId = process.argv[2];
const email = process.argv[3] ?? "owner@walaapass.com";

if (!clerkUserId) {
  console.error("Usage: node scripts/provision-clerk-user.mjs <clerk_user_id> [email]");
  process.exit(1);
}

const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

const existing = await sql`
  SELECT u.id FROM users u WHERE u.clerk_user_id = ${clerkUserId} LIMIT 1
`;
if (existing.length) {
  console.log("User already exists:", existing[0].id);
  await sql.end();
  process.exit(0);
}

const slug = `org-${Date.now().toString(36)}`;
const [org] = await sql`
  INSERT INTO organizations (name, slug) VALUES (${"مشروع ولاء باس"}, ${slug}) RETURNING id, name, slug
`;
const [user] = await sql`
  INSERT INTO users (clerk_user_id, organization_id, email, role)
  VALUES (${clerkUserId}, ${org.id}, ${email}, 'owner') RETURNING id
`;
await sql`
  INSERT INTO branches (organization_id, name, city) VALUES (${org.id}, ${"الفرع الرئيسي"}, ${"بغداد"})
`;

console.log("Created:", { org, user });
await sql.end();
