import "dotenv/config";
import postgres from "postgres";

const tables = [
  "organizations",
  "users",
  "branches",
  "campaigns",
  "passes",
  "customers",
  "customer_passes",
  "pass_events",
  "redemptions",
  "wallet_installs",
  "lead_submissions",
];

const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

for (const table of tables) {
  await sql.unsafe(`ALTER TABLE IF EXISTS public.${table} DISABLE ROW LEVEL SECURITY`);
  console.log(`RLS disabled: ${table}`);
}

await sql.end();
