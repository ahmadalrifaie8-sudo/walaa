import { auth } from "@clerk/tanstack-react-start/server";
import { eq } from "drizzle-orm";
import { DrizzleQueryError } from "drizzle-orm";

import { getDb, schema } from "@/db";

export type AppUser = {
  id: string;
  clerkUserId: string;
  organizationId: string;
  email: string;
  role: "owner" | "manager" | "staff";
  branchId: string | null;
  organizationName: string;
  organizationSlug: string;
  planTier: "starter" | "growth" | "enterprise";
};

function wrapDbError(error: unknown): never {
  if (error instanceof DrizzleQueryError && error.cause instanceof Error) {
    throw new Error(`DATABASE_ERROR: ${error.cause.message}`, { cause: error.cause });
  }
  throw error;
}

export async function requireClerkUserId(): Promise<string> {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("UNAUTHORIZED");
  }
  return userId;
}

export async function findAppUserByClerkId(clerkUserId: string): Promise<AppUser | null> {
  try {
    const db = getDb();
    const [row] = await db
      .select({
        id: schema.users.id,
        clerkUserId: schema.users.clerkUserId,
        organizationId: schema.users.organizationId,
        email: schema.users.email,
        role: schema.users.role,
        branchId: schema.users.branchId,
        organizationName: schema.organizations.name,
        organizationSlug: schema.organizations.slug,
        planTier: schema.organizations.planTier,
      })
      .from(schema.users)
      .innerJoin(
        schema.organizations,
        eq(schema.users.organizationId, schema.organizations.id),
      )
      .where(eq(schema.users.clerkUserId, clerkUserId))
      .limit(1);

    if (!row) return null;

    return {
      id: row.id,
      clerkUserId: row.clerkUserId,
      organizationId: row.organizationId,
      email: row.email,
      role: row.role,
      branchId: row.branchId,
      organizationName: row.organizationName,
      organizationSlug: row.organizationSlug,
      planTier: row.planTier,
    };
  } catch (error) {
    wrapDbError(error);
  }
}

export async function getAppUser(): Promise<AppUser | null> {
  const { userId } = await auth();
  if (!userId) return null;
  return findAppUserByClerkId(userId);
}

export async function requireAppUser(): Promise<AppUser> {
  const user = await getAppUser();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  return user;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\w\u0600-\u06FF]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export async function ensureAppUserForClerk(
  clerkUserId: string,
  email: string,
  businessName?: string,
): Promise<AppUser> {
  const existing = await findAppUserByClerkId(clerkUserId);
  if (existing) return existing;

  try {
    const db = getDb();
    const name = businessName?.trim() || email.split("@")[0] || "مشروعي";
    let slug = slugify(name) || "org";
    const [slugExists] = await db
      .select({ id: schema.organizations.id })
      .from(schema.organizations)
      .where(eq(schema.organizations.slug, slug))
      .limit(1);
    if (slugExists) {
      slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
    }

    const [org] = await db.insert(schema.organizations).values({ name, slug }).returning();

    const [user] = await db
      .insert(schema.users)
      .values({
        clerkUserId,
        organizationId: org.id,
        email,
        role: "owner",
      })
      .returning();

    await db.insert(schema.branches).values({
      organizationId: org.id,
      name: "الفرع الرئيسي",
      city: "بغداد",
    });

    return {
      id: user.id,
      clerkUserId: user.clerkUserId,
      organizationId: org.id,
      email: user.email,
      role: user.role,
      branchId: user.branchId,
      organizationName: org.name,
      organizationSlug: org.slug,
      planTier: org.planTier,
    };
  } catch (error) {
    wrapDbError(error);
  }
}
