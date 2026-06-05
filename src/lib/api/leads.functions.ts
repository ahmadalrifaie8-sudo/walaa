import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { getDb, schema } from "@/db";
import { sendLeadEmail } from "@/lib/email/resend.server";

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().min(1),
      email: z.string().email(),
      phone: z.string().optional(),
      message: z.string().optional(),
    }),
  )
  .handler(async ({ data }) => {
    const db = getDb();
    await db.insert(schema.leadSubmissions).values(data);
    await sendLeadEmail(data);
    return { ok: true };
  });
