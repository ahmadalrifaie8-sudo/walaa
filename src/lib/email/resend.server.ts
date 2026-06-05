import { Resend } from "resend";

import { getServerConfig } from "@/lib/config.server";

export async function sendLeadEmail(payload: {
  name: string;
  email: string;
  phone?: string;
  message?: string;
}) {
  const { resendApiKey, resendFromEmail } = getServerConfig();
  if (!resendApiKey) return { sent: false };

  const resend = new Resend(resendApiKey);
  await resend.emails.send({
    from: resendFromEmail,
    to: resendFromEmail,
    subject: `طلب عرض WalaaPass — ${payload.name}`,
    html: `<p>الاسم: ${payload.name}</p><p>البريد: ${payload.email}</p><p>الهاتف: ${payload.phone ?? "-"}</p><p>${payload.message ?? ""}</p>`,
  });
  return { sent: true };
}

export async function sendWelcomeEmail(to: string, businessName: string) {
  const { resendApiKey, resendFromEmail } = getServerConfig();
  if (!resendApiKey) return { sent: false };

  const resend = new Resend(resendApiKey);
  await resend.emails.send({
    from: resendFromEmail,
    to,
    subject: "مرحباً بك في ولاء باس",
    html: `<p>مرحباً! تم إنشاء حساب <strong>${businessName}</strong> على ولاء باس. ابدأ بإنشاء أول حملة من لوحة التحكم.</p>`,
  });
  return { sent: true };
}
