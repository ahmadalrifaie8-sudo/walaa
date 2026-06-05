import type { AppUser } from "./auth.server";

const LIMITS = {
  starter: { campaigns: 1, branches: 1 },
  growth: { campaigns: 10, branches: 5 },
  enterprise: { campaigns: 999, branches: 99 },
} as const;

export function getPlanLimits(tier: AppUser["planTier"]) {
  return LIMITS[tier];
}
