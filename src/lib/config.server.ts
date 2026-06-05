import process from "node:process";

export function getServerConfig() {
  const vercelHost = process.env.VERCEL_URL;
  const appUrl =
    process.env.VITE_APP_URL ??
    (vercelHost ? `https://${vercelHost}` : "http://localhost:8080");

  return {
    nodeEnv: process.env.NODE_ENV,
    databaseUrl: process.env.DATABASE_URL,
    supabase: {
      url: process.env.VITE_SUPABASE_URL ?? process.env.SUPABASE_URL,
      publishableKey: process.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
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
      webServiceUrl: process.env.APPLE_PASS_WEB_SERVICE_URL,
    },
    google: {
      issuerId: process.env.GOOGLE_WALLET_ISSUER_ID,
      credentialsJson: process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON,
    },
    sentryDsn: process.env.SENTRY_DSN,
  };
}

export function requireDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not configured");
  }
  return url;
}
