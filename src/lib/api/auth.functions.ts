import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { auth } from "@clerk/tanstack-react-start/server";
import { ensureAppUserForClerk } from "@/lib/auth.server";

export const syncAppUser = createServerFn({ method: "POST" })
  .inputValidator(
    z
      .object({
        businessName: z.string().optional(),
      })
      .optional(),
  )
  .handler(async ({ data }) => {
    const { userId, sessionClaims } = await auth();
    if (!userId) {
      throw new Error("UNAUTHORIZED");
    }
    const email =
      (sessionClaims?.email as string | undefined) ??
      (sessionClaims?.primary_email_address as string | undefined) ??
      "user@walaapass.com";

    return ensureAppUserForClerk(userId, email, data?.businessName);
  });

export const getCurrentAppUser = createServerFn({ method: "GET" }).handler(async () => {
  const { userId, sessionClaims } = await auth();
  if (!userId) return null;
  const email =
    (sessionClaims?.email as string | undefined) ??
    (sessionClaims?.primary_email_address as string | undefined) ??
    "user@walaapass.com";
  return ensureAppUserForClerk(userId, email);
});
