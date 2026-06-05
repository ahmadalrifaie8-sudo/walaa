import "../_libs/dotenv.mjs";
import { P as Postgres } from "../_libs/postgres.mjs";
import process from "node:process";
import { b as drizzle, p as pgTable, t as timestamp, f as text, u as uuid, h as pgEnum, j as uniqueIndex, k as integer, m as jsonb, n as boolean } from "../_libs/drizzle-orm.mjs";
const userRoleEnum = pgEnum("user_role", ["owner", "manager", "staff"]);
const cardTypeEnum = pgEnum("card_type", ["coupon", "points", "stamps", "vip", "gift"]);
const themeKeyEnum = pgEnum("theme_key", ["blue", "gold", "purple", "green", "black"]);
const campaignStatusEnum = pgEnum("campaign_status", ["draft", "published", "archived"]);
const planTierEnum = pgEnum("plan_tier", ["starter", "growth", "enterprise"]);
const passEventTypeEnum = pgEnum("pass_event_type", ["view", "install", "scan", "redeem"]);
const organizations = pgTable("organizations", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  planTier: planTierEnum("plan_tier").default("starter").notNull(),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});
const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    clerkUserId: text("clerk_user_id").notNull(),
    organizationId: uuid("organization_id").notNull().references(() => organizations.id, { onDelete: "cascade" }),
    email: text("email").notNull(),
    role: userRoleEnum("role").default("owner").notNull(),
    branchId: uuid("branch_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
  },
  (t) => [uniqueIndex("users_clerk_idx").on(t.clerkUserId)]
);
const branches = pgTable("branches", {
  id: uuid("id").primaryKey().defaultRandom(),
  organizationId: uuid("organization_id").notNull().references(() => organizations.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  city: text("city"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
const campaigns = pgTable("campaigns", {
  id: uuid("id").primaryKey().defaultRandom(),
  organizationId: uuid("organization_id").notNull().references(() => organizations.id, { onDelete: "cascade" }),
  slug: text("slug").notNull(),
  name: text("name").notNull(),
  businessType: text("business_type").notNull(),
  cardType: cardTypeEnum("card_type").notNull(),
  theme: themeKeyEnum("theme").notNull(),
  offerText: text("offer_text").notNull(),
  businessName: text("business_name").notNull(),
  logoUrl: text("logo_url"),
  status: campaignStatusEnum("status").default("draft").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});
const passes = pgTable("passes", {
  id: uuid("id").primaryKey().defaultRandom(),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  appleSerialNumber: text("apple_serial_number"),
  googleObjectId: text("google_object_id"),
  googleClassId: text("google_class_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
const customers = pgTable("customers", {
  id: uuid("id").primaryKey().defaultRandom(),
  organizationId: uuid("organization_id").notNull().references(() => organizations.id, { onDelete: "cascade" }),
  displayName: text("display_name"),
  phone: text("phone"),
  email: text("email"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
const customerPasses = pgTable("customer_passes", {
  id: uuid("id").primaryKey().defaultRandom(),
  customerId: uuid("customer_id").notNull().references(() => customers.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  pointsBalance: integer("points_balance").default(0).notNull(),
  stampsCount: integer("stamps_count").default(0).notNull(),
  appleDeviceLibraryId: text("apple_device_library_id"),
  installedAt: timestamp("installed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
const passEvents = pgTable("pass_events", {
  id: uuid("id").primaryKey().defaultRandom(),
  organizationId: uuid("organization_id").notNull().references(() => organizations.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id").references(() => campaigns.id, { onDelete: "set null" }),
  customerPassId: uuid("customer_pass_id").references(() => customerPasses.id, {
    onDelete: "set null"
  }),
  branchId: uuid("branch_id").references(() => branches.id, { onDelete: "set null" }),
  eventType: passEventTypeEnum("event_type").notNull(),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
const redemptions = pgTable("redemptions", {
  id: uuid("id").primaryKey().defaultRandom(),
  customerPassId: uuid("customer_pass_id").notNull().references(() => customerPasses.id, { onDelete: "cascade" }),
  staffUserId: uuid("staff_user_id").references(() => users.id, { onDelete: "set null" }),
  branchId: uuid("branch_id").references(() => branches.id, { onDelete: "set null" }),
  idempotencyKey: text("idempotency_key").notNull().unique(),
  pointsDelta: integer("points_delta").default(0).notNull(),
  stampsDelta: integer("stamps_delta").default(0).notNull(),
  couponRedeemed: boolean("coupon_redeemed").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
const walletInstalls = pgTable("wallet_installs", {
  id: uuid("id").primaryKey().defaultRandom(),
  customerPassId: uuid("customer_pass_id").notNull().references(() => customerPasses.id, { onDelete: "cascade" }),
  platform: text("platform").notNull(),
  externalId: text("external_id").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
const leadSubmissions = pgTable("lead_submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});
const schema = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  branches,
  campaignStatusEnum,
  campaigns,
  cardTypeEnum,
  customerPasses,
  customers,
  leadSubmissions,
  organizations,
  passEventTypeEnum,
  passEvents,
  passes,
  planTierEnum,
  redemptions,
  themeKeyEnum,
  userRoleEnum,
  users,
  walletInstalls
}, Symbol.toStringTag, { value: "Module" }));
function getServerConfig() {
  const vercelHost = process.env.VERCEL_URL;
  const appUrl = process.env.VITE_APP_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:8080");
  return {
    nodeEnv: process.env.NODE_ENV,
    databaseUrl: process.env.DATABASE_URL,
    supabase: {
      url: process.env.VITE_SUPABASE_URL ?? process.env.SUPABASE_URL,
      publishableKey: process.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY
    },
    clerkSecretKey: process.env.CLERK_SECRET_KEY,
    stripeSecretKey: process.env.STRIPE_SECRET_KEY,
    stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
    blobReadWriteToken: process.env.BLOB_READ_WRITE_TOKEN,
    resendApiKey: process.env.RESEND_API_KEY,
    resendFromEmail: process.env.RESEND_FROM_EMAIL ?? "hello@walaapass.com",
    cronSecret: process.env.CRON_SECRET,
    appUrl,
    apple: {
      passTypeId: process.env.APPLE_PASS_TYPE_IDENTIFIER,
      teamId: process.env.APPLE_TEAM_IDENTIFIER,
      certBase64: process.env.APPLE_PASS_CERT_BASE64,
      certPassword: process.env.APPLE_PASS_CERT_PASSWORD,
      wwdrBase64: process.env.APPLE_WWDR_CERT_BASE64,
      webServiceUrl: process.env.APPLE_PASS_WEB_SERVICE_URL
    },
    google: {
      issuerId: process.env.GOOGLE_WALLET_ISSUER_ID,
      credentialsJson: process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON
    },
    sentryDsn: process.env.SENTRY_DSN
  };
}
function requireDatabaseUrl() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not configured");
  }
  return url;
}
let dbInstance = null;
let sqlClient = null;
function getDb() {
  if (!dbInstance) {
    const url = requireDatabaseUrl();
    sqlClient = Postgres(url, {
      ssl: url.includes("supabase.co") ? "require" : void 0,
      prepare: false,
      max: 10,
      idle_timeout: 20,
      connect_timeout: 30
    });
    dbInstance = drizzle(sqlClient, { schema });
  }
  return dbInstance;
}
export {
  customers as a,
  passEvents as b,
  campaigns as c,
  getServerConfig as d,
  customerPasses as e,
  branches as f,
  getDb as g,
  leadSubmissions as l,
  organizations as o,
  passes as p,
  redemptions as r,
  users as u
};
