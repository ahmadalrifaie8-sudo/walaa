import {
  pgTable,
  text,
  timestamp,
  uuid,
  integer,
  jsonb,
  pgEnum,
  boolean,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", ["owner", "manager", "staff"]);
export const cardTypeEnum = pgEnum("card_type", ["coupon", "points", "stamps", "vip", "gift"]);
export const themeKeyEnum = pgEnum("theme_key", ["blue", "gold", "purple", "green", "black"]);
export const campaignStatusEnum = pgEnum("campaign_status", ["draft", "published", "archived"]);
export const planTierEnum = pgEnum("plan_tier", ["starter", "growth", "enterprise"]);
export const passEventTypeEnum = pgEnum("pass_event_type", ["view", "install", "scan", "redeem"]);

export const organizations = pgTable("organizations", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  planTier: planTierEnum("plan_tier").default("starter").notNull(),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    clerkUserId: text("clerk_user_id").notNull(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    email: text("email").notNull(),
    role: userRoleEnum("role").default("owner").notNull(),
    branchId: uuid("branch_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [uniqueIndex("users_clerk_idx").on(t.clerkUserId)],
);

export const branches = pgTable("branches", {
  id: uuid("id").primaryKey().defaultRandom(),
  organizationId: uuid("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  city: text("city"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const campaigns = pgTable("campaigns", {
  id: uuid("id").primaryKey().defaultRandom(),
  organizationId: uuid("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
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
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const passes = pgTable("passes", {
  id: uuid("id").primaryKey().defaultRandom(),
  campaignId: uuid("campaign_id")
    .notNull()
    .references(() => campaigns.id, { onDelete: "cascade" }),
  appleSerialNumber: text("apple_serial_number"),
  googleObjectId: text("google_object_id"),
  googleClassId: text("google_class_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const customers = pgTable("customers", {
  id: uuid("id").primaryKey().defaultRandom(),
  organizationId: uuid("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  displayName: text("display_name"),
  phone: text("phone"),
  email: text("email"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const customerPasses = pgTable("customer_passes", {
  id: uuid("id").primaryKey().defaultRandom(),
  customerId: uuid("customer_id")
    .notNull()
    .references(() => customers.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id")
    .notNull()
    .references(() => campaigns.id, { onDelete: "cascade" }),
  pointsBalance: integer("points_balance").default(0).notNull(),
  stampsCount: integer("stamps_count").default(0).notNull(),
  appleDeviceLibraryId: text("apple_device_library_id"),
  installedAt: timestamp("installed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const passEvents = pgTable("pass_events", {
  id: uuid("id").primaryKey().defaultRandom(),
  organizationId: uuid("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  campaignId: uuid("campaign_id").references(() => campaigns.id, { onDelete: "set null" }),
  customerPassId: uuid("customer_pass_id").references(() => customerPasses.id, {
    onDelete: "set null",
  }),
  branchId: uuid("branch_id").references(() => branches.id, { onDelete: "set null" }),
  eventType: passEventTypeEnum("event_type").notNull(),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const redemptions = pgTable("redemptions", {
  id: uuid("id").primaryKey().defaultRandom(),
  customerPassId: uuid("customer_pass_id")
    .notNull()
    .references(() => customerPasses.id, { onDelete: "cascade" }),
  staffUserId: uuid("staff_user_id").references(() => users.id, { onDelete: "set null" }),
  branchId: uuid("branch_id").references(() => branches.id, { onDelete: "set null" }),
  idempotencyKey: text("idempotency_key").notNull().unique(),
  pointsDelta: integer("points_delta").default(0).notNull(),
  stampsDelta: integer("stamps_delta").default(0).notNull(),
  couponRedeemed: boolean("coupon_redeemed").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const walletInstalls = pgTable("wallet_installs", {
  id: uuid("id").primaryKey().defaultRandom(),
  customerPassId: uuid("customer_pass_id")
    .notNull()
    .references(() => customerPasses.id, { onDelete: "cascade" }),
  platform: text("platform").notNull(),
  externalId: text("external_id").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const leadSubmissions = pgTable("lead_submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
