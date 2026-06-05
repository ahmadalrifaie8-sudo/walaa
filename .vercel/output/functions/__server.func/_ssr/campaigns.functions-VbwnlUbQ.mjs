import { c as createServerRpc } from "./createServerRpc-DcXu2RyM.mjs";
import { c as createServerFn } from "./server-BH1F3Yqc.mjs";
import { p as put } from "../_libs/vercel__blob.mjs";
import { g as getDb, c as campaigns, p as passes, a as customers, b as passEvents } from "./index-CN_0SgWf.mjs";
import { r as requireAppUser } from "./auth.server-BKcu_Us5.mjs";
import { p as publishCampaignToWallets } from "./index.server-DbNmTLmv.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/dotenv.mjs";
import "../_libs/postgres.mjs";
import "../_libs/clerk__backend.mjs";
import "../_libs/passkit-generator.mjs";
import { d as desc, e as eq, a as and, c as count } from "../_libs/drizzle-orm.mjs";
import { o as objectType, s as stringType, e as enumType } from "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "../_libs/scheduler.mjs";
import "../_libs/isbot.mjs";
import "../_libs/is-node-process.mjs";
import "../_libs/is-buffer.mjs";
import "../_libs/async-retry.mjs";
import "../_libs/retry.mjs";
import "../_libs/undici.mjs";
import "node:assert";
import "node:net";
import "node:util";
import "node:querystring";
import "node:events";
import "node:diagnostics_channel";
import "node:tls";
import "node:zlib";
import "node:perf_hooks";
import "node:util/types";
import "node:worker_threads";
import "node:url";
import "node:console";
import "node:dns";
import "string_decoder";
import "node:http";
import "node:buffer";
import "../_libs/throttleit.mjs";
import "node:process";
import "./index-CSLGDVeV.mjs";
import "../_libs/clerk__shared.mjs";
import "../_libs/dequal.mjs";
import "./getGlobalStartContext-C6H6C2KH.mjs";
import "./apple.server-D9bfb6F5.mjs";
import "../_libs/nanoid.mjs";
import "node:crypto";
import "fs";
import "path";
import "os";
import "net";
import "tls";
import "perf_hooks";
import "node:path";
import "../_libs/joi.mjs";
import "../_libs/hapi__hoek.mjs";
import "../_libs/sideway__formula.mjs";
import "../_libs/sideway__pinpoint.mjs";
import "../_libs/hapi__topo.mjs";
import "../_libs/@sideway/address.mjs";
import "url";
import "../_libs/do-not-zip.mjs";
import "node:fs";
import "../_libs/node-forge.mjs";
import "node:os";
const LIMITS = {
  starter: { campaigns: 1, branches: 1 },
  growth: { campaigns: 10, branches: 5 },
  enterprise: { campaigns: 999, branches: 99 }
};
function getPlanLimits(tier) {
  return LIMITS[tier];
}
const campaignInput = objectType({
  name: stringType().min(1),
  businessType: stringType().min(1),
  businessName: stringType().min(1),
  cardType: enumType(["coupon", "points", "stamps", "vip", "gift"]),
  theme: enumType(["blue", "gold", "purple", "green", "black"]),
  offerText: stringType().min(1),
  logoUrl: stringType().url().optional().nullable()
});
const listCampaigns_createServerFn_handler = createServerRpc({
  id: "7f56725641a6d757851d016f2576354e067e3f8027441dbf86d08ff1b1496669",
  name: "listCampaigns",
  filename: "src/lib/api/campaigns.functions.ts"
}, (opts) => listCampaigns.__executeServer(opts));
const listCampaigns = createServerFn({
  method: "GET"
}).handler(listCampaigns_createServerFn_handler, async () => {
  const user = await requireAppUser();
  const db = getDb();
  return db.query.campaigns.findMany({
    where: eq(campaigns.organizationId, user.organizationId),
    orderBy: [desc(campaigns.createdAt)]
  });
});
const getCampaignById_createServerFn_handler = createServerRpc({
  id: "6ce02c1435e917d95746a84d2798fd1b29655bb1dd4c98a9df8ea62687f7a8f1",
  name: "getCampaignById",
  filename: "src/lib/api/campaigns.functions.ts"
}, (opts) => getCampaignById.__executeServer(opts));
const getCampaignById = createServerFn({
  method: "GET"
}).inputValidator(objectType({
  id: stringType().uuid()
})).handler(getCampaignById_createServerFn_handler, async ({
  data
}) => {
  const user = await requireAppUser();
  const db = getDb();
  return db.query.campaigns.findFirst({
    where: and(eq(campaigns.id, data.id), eq(campaigns.organizationId, user.organizationId))
  });
});
const createCampaign_createServerFn_handler = createServerRpc({
  id: "f92a8f53da9f35c959b577c1145899660ffbb949b8bac1280c7ce1d1e3ac888c",
  name: "createCampaign",
  filename: "src/lib/api/campaigns.functions.ts"
}, (opts) => createCampaign.__executeServer(opts));
const createCampaign = createServerFn({
  method: "POST"
}).inputValidator(campaignInput).handler(createCampaign_createServerFn_handler, async ({
  data
}) => {
  const user = await requireAppUser();
  const db = getDb();
  const limits = getPlanLimits(user.planTier);
  const [{
    value: total
  }] = await db.select({
    value: count()
  }).from(campaigns).where(eq(campaigns.organizationId, user.organizationId));
  if (Number(total) >= limits.campaigns) {
    throw new Error("PLAN_LIMIT_CAMPAIGNS");
  }
  const slugBase = data.name.toLowerCase().replace(/[^\w\u0600-\u06FF]+/g, "-").slice(0, 40);
  const slug = `${slugBase}-${Date.now().toString(36).slice(-4)}`;
  const [row] = await db.insert(campaigns).values({
    organizationId: user.organizationId,
    slug,
    name: data.name,
    businessType: data.businessType,
    businessName: data.businessName,
    cardType: data.cardType,
    theme: data.theme,
    offerText: data.offerText,
    logoUrl: data.logoUrl ?? null,
    status: "draft"
  }).returning();
  return row;
});
const updateCampaign_createServerFn_handler = createServerRpc({
  id: "35103e13e612db2bb7de16f4279dc69f64e71e199077eb7d40fd01cfb354c49e",
  name: "updateCampaign",
  filename: "src/lib/api/campaigns.functions.ts"
}, (opts) => updateCampaign.__executeServer(opts));
const updateCampaign = createServerFn({
  method: "POST"
}).inputValidator(campaignInput.extend({
  id: stringType().uuid()
})).handler(updateCampaign_createServerFn_handler, async ({
  data
}) => {
  const user = await requireAppUser();
  const db = getDb();
  const [row] = await db.update(campaigns).set({
    name: data.name,
    businessType: data.businessType,
    businessName: data.businessName,
    cardType: data.cardType,
    theme: data.theme,
    offerText: data.offerText,
    logoUrl: data.logoUrl ?? null,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(and(eq(campaigns.id, data.id), eq(campaigns.organizationId, user.organizationId))).returning();
  if (!row) throw new Error("NOT_FOUND");
  return row;
});
const publishCampaign_createServerFn_handler = createServerRpc({
  id: "0b2936ef86a07bdce44acf35846048d758448f0e87cb4a9e577e1def92223dd2",
  name: "publishCampaign",
  filename: "src/lib/api/campaigns.functions.ts"
}, (opts) => publishCampaign.__executeServer(opts));
const publishCampaign = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  id: stringType().uuid()
})).handler(publishCampaign_createServerFn_handler, async ({
  data
}) => {
  const user = await requireAppUser();
  const db = getDb();
  const campaign = await db.query.campaigns.findFirst({
    where: and(eq(campaigns.id, data.id), eq(campaigns.organizationId, user.organizationId))
  });
  if (!campaign) throw new Error("NOT_FOUND");
  const walletIds = await publishCampaignToWallets(campaign);
  const [row] = await db.update(campaigns).set({
    status: "published",
    publishedAt: /* @__PURE__ */ new Date(),
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(campaigns.id, data.id)).returning();
  await db.insert(passes).values({
    campaignId: data.id,
    appleSerialNumber: walletIds.appleSerialNumber,
    googleObjectId: walletIds.googleObjectId,
    googleClassId: walletIds.googleClassId
  });
  return row;
});
const getPublicCampaign_createServerFn_handler = createServerRpc({
  id: "1569e8062119cbd00b35922535f398dc9fadf7aac3ec846ab6da223daeda57ff",
  name: "getPublicCampaign",
  filename: "src/lib/api/campaigns.functions.ts"
}, (opts) => getPublicCampaign.__executeServer(opts));
const getPublicCampaign = createServerFn({
  method: "GET"
}).inputValidator(objectType({
  slug: stringType().min(1)
})).handler(getPublicCampaign_createServerFn_handler, async ({
  data
}) => {
  const db = getDb();
  const campaign = await db.query.campaigns.findFirst({
    where: and(eq(campaigns.slug, data.slug), eq(campaigns.status, "published"))
  });
  if (!campaign) return null;
  return campaign;
});
const uploadCampaignLogo_createServerFn_handler = createServerRpc({
  id: "fffa0e1173b71acd0f461eb2b59b3bb7d0a18e46cdaceed26da232b71916d871",
  name: "uploadCampaignLogo",
  filename: "src/lib/api/campaigns.functions.ts"
}, (opts) => uploadCampaignLogo.__executeServer(opts));
const uploadCampaignLogo = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  filename: stringType(),
  base64: stringType(),
  contentType: stringType()
})).handler(uploadCampaignLogo_createServerFn_handler, async ({
  data
}) => {
  await requireAppUser();
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    throw new Error("BLOB_NOT_CONFIGURED");
  }
  const buffer = Buffer.from(data.base64, "base64");
  const blob = await put(data.filename, buffer, {
    access: "public",
    token,
    contentType: data.contentType
  });
  return {
    url: blob.url
  };
});
const getDashboardStats_createServerFn_handler = createServerRpc({
  id: "e8c6c4a787f2d344295b6975b7d6e39aff6cfe9c21c23b84d0b77b72502eb99f",
  name: "getDashboardStats",
  filename: "src/lib/api/campaigns.functions.ts"
}, (opts) => getDashboardStats.__executeServer(opts));
const getDashboardStats = createServerFn({
  method: "GET"
}).handler(getDashboardStats_createServerFn_handler, async () => {
  const user = await requireAppUser();
  const db = getDb();
  const [campaignsCount] = await db.select({
    value: count()
  }).from(campaigns).where(eq(campaigns.organizationId, user.organizationId));
  const [customersCount] = await db.select({
    value: count()
  }).from(customers).where(eq(customers.organizationId, user.organizationId));
  const [eventsCount] = await db.select({
    value: count()
  }).from(passEvents).where(eq(passEvents.organizationId, user.organizationId));
  const recentEvents = await db.query.passEvents.findMany({
    where: eq(passEvents.organizationId, user.organizationId),
    orderBy: [desc(passEvents.createdAt)],
    limit: 10
  });
  return {
    campaigns: Number(campaignsCount?.value ?? 0),
    customers: Number(customersCount?.value ?? 0),
    events: Number(eventsCount?.value ?? 0),
    recentEvents
  };
});
export {
  createCampaign_createServerFn_handler,
  getCampaignById_createServerFn_handler,
  getDashboardStats_createServerFn_handler,
  getPublicCampaign_createServerFn_handler,
  listCampaigns_createServerFn_handler,
  publishCampaign_createServerFn_handler,
  updateCampaign_createServerFn_handler,
  uploadCampaignLogo_createServerFn_handler
};
