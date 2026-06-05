import { g as getDb, o as organizations, u as users, f as branches } from "./index-CN_0SgWf.mjs";
import { g as getAuthObjectForAcceptedToken } from "../_libs/clerk__backend.mjs";
import { e as errorThrower } from "./index-CSLGDVeV.mjs";
import { g as getGlobalStartContext } from "./getGlobalStartContext-C6H6C2KH.mjs";
import { e as eq, D as DrizzleQueryError } from "../_libs/drizzle-orm.mjs";
var createErrorMessage = (msg) => {
  return `🔒 Clerk: ${msg.trim()}

For more info, check out the docs: https://clerk.com/docs,
or come say hi in our discord server: https://clerk.com/discord

`;
};
createErrorMessage(`
  You're calling 'getAuth()' from a server function, without providing the request object.
  Example:

  export const someServerFunction = createServerFn({ method: 'GET' }).handler(async () => {
    const request = getWebRequest()
    const auth = getAuth(request);
    ...
  });
  `);
var clerkMiddlewareNotConfigured = createErrorMessage(`
It looks like you're trying to use Clerk without configuring the middleware.

To fix this, make sure you have the \`clerkMiddleware()\` configured in your \`createStart()\` function in your \`src/start.ts\` file.`);
var auth = (async (opts) => {
  const authObjectFn = getGlobalStartContext().auth;
  if (!authObjectFn) {
    return errorThrower.throw(clerkMiddlewareNotConfigured);
  }
  const authObject = await Promise.resolve(authObjectFn({ treatPendingAsSignedOut: opts?.treatPendingAsSignedOut }));
  return getAuthObjectForAcceptedToken({ authObject, acceptsToken: opts?.acceptsToken });
});
function wrapDbError(error) {
  if (error instanceof DrizzleQueryError && error.cause instanceof Error) {
    throw new Error(`DATABASE_ERROR: ${error.cause.message}`, { cause: error.cause });
  }
  throw error;
}
async function findAppUserByClerkId(clerkUserId) {
  try {
    const db = getDb();
    const [row] = await db.select({
      id: users.id,
      clerkUserId: users.clerkUserId,
      organizationId: users.organizationId,
      email: users.email,
      role: users.role,
      branchId: users.branchId,
      organizationName: organizations.name,
      organizationSlug: organizations.slug,
      planTier: organizations.planTier
    }).from(users).innerJoin(
      organizations,
      eq(users.organizationId, organizations.id)
    ).where(eq(users.clerkUserId, clerkUserId)).limit(1);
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
      planTier: row.planTier
    };
  } catch (error) {
    wrapDbError(error);
  }
}
async function getAppUser() {
  const { userId } = await auth();
  if (!userId) return null;
  return findAppUserByClerkId(userId);
}
async function requireAppUser() {
  const user = await getAppUser();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  return user;
}
function slugify(input) {
  return input.toLowerCase().replace(/[^\w\u0600-\u06FF]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
}
async function ensureAppUserForClerk(clerkUserId, email, businessName) {
  const existing = await findAppUserByClerkId(clerkUserId);
  if (existing) return existing;
  try {
    const db = getDb();
    const name = businessName?.trim() || email.split("@")[0] || "مشروعي";
    let slug = slugify(name) || "org";
    const [slugExists] = await db.select({ id: organizations.id }).from(organizations).where(eq(organizations.slug, slug)).limit(1);
    if (slugExists) {
      slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
    }
    const [org] = await db.insert(organizations).values({ name, slug }).returning();
    const [user] = await db.insert(users).values({
      clerkUserId,
      organizationId: org.id,
      email,
      role: "owner"
    }).returning();
    await db.insert(branches).values({
      organizationId: org.id,
      name: "الفرع الرئيسي",
      city: "بغداد"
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
      planTier: org.planTier
    };
  } catch (error) {
    wrapDbError(error);
  }
}
export {
  auth as a,
  ensureAppUserForClerk as e,
  requireAppUser as r
};
