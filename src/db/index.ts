import "dotenv/config";

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";
import { requireDatabaseUrl } from "@/lib/config.server";

let dbInstance: ReturnType<typeof drizzle<typeof schema>> | null = null;
let sqlClient: ReturnType<typeof postgres> | null = null;

export function getDb() {
  if (!dbInstance) {
    const url = requireDatabaseUrl();
    sqlClient = postgres(url, {
      ssl: url.includes("supabase.co") ? "require" : undefined,
      prepare: false,
      max: 10,
      idle_timeout: 20,
      connect_timeout: 30,
    });
    dbInstance = drizzle(sqlClient, { schema });
  }
  return dbInstance;
}

export { schema };
