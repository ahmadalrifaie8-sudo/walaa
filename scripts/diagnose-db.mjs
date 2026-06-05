import "dotenv/config";
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

try {
  const tables = await sql`
    SELECT table_name FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name IN ('users', 'organizations')
    ORDER BY table_name
  `;
  console.log("Tables:", tables);

  const cols = await sql`
    SELECT column_name, data_type FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'users'
    ORDER BY ordinal_position
  `;
  console.log("users columns:", cols);

  const testId = "user_3Effyl5XiWWFY2xmDI6qMH7hWk9";
  const rows = await sql`
    SELECT u.id, u.clerk_user_id, o.name
    FROM users u
    INNER JOIN organizations o ON u.organization_id = o.id
    WHERE u.clerk_user_id = ${testId}
    LIMIT 1
  `;
  console.log("Query result:", rows);

  const rls = await sql`
    SELECT tablename, rowsecurity FROM pg_tables
    WHERE schemaname = 'public' AND tablename IN ('users', 'organizations')
  `;
  console.log("RLS:", rls);
} catch (e) {
  console.error("Error:", e);
} finally {
  await sql.end();
}
