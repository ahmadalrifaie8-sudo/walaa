import "dotenv/config";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL missing");
  process.exit(1);
}

const sql = postgres(url, { ssl: "require", connect_timeout: 20 });
try {
  const rows = await sql`SELECT 1 AS ok`;
  console.log("Connected:", rows);
} catch (err) {
  console.error("Connection failed:", err);
  process.exit(1);
} finally {
  await sql.end();
}
