import { b as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent, d as ScriptOnce, e as useNavigate, f as useLocation } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports, R as React } from "../_libs/react.mjs";
import { I as InternalClerkProvider } from "../_libs/clerk__react.mjs";
import { i as isClient } from "./index-CSLGDVeV.mjs";
import { g as getPublicEnvVariables } from "./env-688P9QNN.mjs";
import { g as getGlobalStartContext } from "./getGlobalStartContext-C6H6C2KH.mjs";
import { c as createServerFn, T as TSS_SERVER_FUNCTION, g as getServerFnById } from "./server-BH1F3Yqc.mjs";
import { g as getDb, p as passes, c as campaigns, d as getServerConfig, o as organizations } from "./index-CN_0SgWf.mjs";
import { g as getStripe } from "./stripe.server-B_pXH1sp.mjs";
import { g as generateApplePass } from "./apple.server-D9bfb6F5.mjs";
import { e as eq, a as and, l as lt, i as isNotNull } from "../_libs/drizzle-orm.mjs";
import { o as objectType, s as stringType, e as enumType } from "../_libs/zod.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "crypto";
import "stream";
import "../_libs/scheduler.mjs";
import "../_libs/isbot.mjs";
import "../_libs/clerk__shared.mjs";
import "../_libs/dequal.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/dotenv.mjs";
import "fs";
import "path";
import "os";
import "../_libs/postgres.mjs";
import "net";
import "tls";
import "perf_hooks";
import "node:process";
import "../_libs/stripe.mjs";
import "events";
import "http";
import "https";
import "../_libs/passkit-generator.mjs";
import "node:buffer";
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
import "../_libs/nanoid.mjs";
import "node:crypto";
var ClerkOptionsCtx = React.createContext(void 0);
ClerkOptionsCtx.displayName = "ClerkOptionsCtx";
var ClerkOptionsProvider = (props) => {
  const { children, options } = props;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ClerkOptionsCtx.Provider, { value: { value: options }, children });
};
var useAwaitableNavigate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const resolveFunctionsRef = React.useRef([]);
  const resolveAll = () => {
    resolveFunctionsRef.current.forEach((resolve) => resolve());
    resolveFunctionsRef.current.splice(0, resolveFunctionsRef.current.length);
  };
  const [_, startTransition] = reactExports.useTransition();
  React.useEffect(() => {
    resolveAll();
  }, [location]);
  return (options) => {
    return new Promise((res) => {
      startTransition(() => {
        resolveFunctionsRef.current.push(res);
        res(navigate(options));
      });
    });
  };
};
var pickFromClerkInitState = (clerkInitState) => {
  const {
    __clerk_ssr_state,
    __publishableKey,
    __proxyUrl,
    __domain,
    __isSatellite,
    __signInUrl,
    __signUpUrl,
    __clerkJSUrl,
    __clerkJSVersion,
    __clerkUIUrl,
    __clerkUIVersion,
    __telemetryDisabled,
    __telemetryDebug,
    __unsafeDisableDevelopmentModeConsoleWarning,
    __signInForceRedirectUrl,
    __signUpForceRedirectUrl,
    __signInFallbackRedirectUrl,
    __signUpFallbackRedirectUrl,
    __keylessClaimUrl,
    __keylessApiKeysUrl,
    __prefetchUI
  } = clerkInitState || {};
  return {
    clerkSsrState: __clerk_ssr_state,
    publishableKey: __publishableKey,
    proxyUrl: __proxyUrl,
    domain: __domain,
    isSatellite: !!__isSatellite,
    signInUrl: __signInUrl,
    signUpUrl: __signUpUrl,
    __internal_clerkJSUrl: __clerkJSUrl,
    __internal_clerkJSVersion: __clerkJSVersion,
    __internal_clerkUIUrl: __clerkUIUrl,
    __internal_clerkUIVersion: __clerkUIVersion,
    prefetchUI: __prefetchUI,
    telemetry: {
      disabled: __telemetryDisabled,
      debug: __telemetryDebug
    },
    unsafe_disableDevelopmentModeConsoleWarning: __unsafeDisableDevelopmentModeConsoleWarning,
    signInForceRedirectUrl: __signInForceRedirectUrl,
    signUpForceRedirectUrl: __signUpForceRedirectUrl,
    signInFallbackRedirectUrl: __signInFallbackRedirectUrl,
    signUpFallbackRedirectUrl: __signUpFallbackRedirectUrl,
    __keylessClaimUrl,
    __keylessApiKeysUrl
  };
};
var mergeWithPublicEnvs = (restInitState) => {
  const envVars = getPublicEnvVariables();
  return {
    ...restInitState,
    publishableKey: restInitState.publishableKey || envVars.publishableKey,
    domain: restInitState.domain || envVars.domain,
    isSatellite: restInitState.isSatellite || envVars.isSatellite,
    signInUrl: restInitState.signInUrl || envVars.signInUrl,
    signUpUrl: restInitState.signUpUrl || envVars.signUpUrl,
    __internal_clerkJSUrl: restInitState.__internal_clerkJSUrl || envVars.clerkJsUrl,
    __internal_clerkJSVersion: restInitState.__internal_clerkJSVersion || envVars.clerkJsVersion,
    __internal_clerkUIUrl: restInitState.__internal_clerkUIUrl || envVars.clerkUIUrl,
    __internal_clerkUIVersion: restInitState.__internal_clerkUIVersion || envVars.clerkUIVersion,
    signInForceRedirectUrl: restInitState.signInForceRedirectUrl,
    prefetchUI: restInitState.prefetchUI ?? envVars.prefetchUI,
    unsafe_disableDevelopmentModeConsoleWarning: restInitState.unsafe_disableDevelopmentModeConsoleWarning ?? envVars.unsafeDisableDevelopmentModeConsoleWarning
  };
};
function parseUrlForNavigation(to, baseUrl) {
  const url = new URL(to, baseUrl);
  const searchParams = Object.fromEntries(url.searchParams);
  return {
    to: url.pathname,
    search: Object.keys(searchParams).length > 0 ? searchParams : void 0,
    hash: url.hash ? url.hash.slice(1) : void 0
  };
}
var SDK_METADATA = {
  name: "@clerk/tanstack-react-start",
  version: "1.3.3"
};
var awaitableNavigateRef = { current: void 0 };
function ClerkProvider({
  children,
  ...providerProps
}) {
  const awaitableNavigate = useAwaitableNavigate();
  const clerkInitialState = getGlobalStartContext()?.clerkInitialState ?? {};
  reactExports.useEffect(() => {
    awaitableNavigateRef.current = awaitableNavigate;
  }, [awaitableNavigate]);
  const clerkInitState = isClient() ? window.__clerk_init_state : clerkInitialState;
  const { clerkSsrState, __keylessClaimUrl, __keylessApiKeysUrl, ...restInitState } = pickFromClerkInitState(
    clerkInitState?.__internal_clerk_state
  );
  const mergedProps = {
    ...mergeWithPublicEnvs(restInitState),
    ...providerProps
  };
  const keylessProps = __keylessClaimUrl ? {
    __internal_keyless_claimKeylessApplicationUrl: __keylessClaimUrl,
    __internal_keyless_copyInstanceKeysUrl: __keylessApiKeysUrl
  } : {};
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScriptOnce, { children: `window.__clerk_init_state = ${JSON.stringify(clerkInitialState)};` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ClerkOptionsProvider, { options: mergedProps, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      InternalClerkProvider,
      {
        initialState: clerkSsrState,
        sdkMetadata: SDK_METADATA,
        routerPush: (to) => {
          const { search, hash, ...rest } = parseUrlForNavigation(to, window.location.origin);
          return awaitableNavigateRef.current?.({
            ...rest,
            search,
            hash,
            replace: false
          });
        },
        routerReplace: (to) => {
          const { search, hash, ...rest } = parseUrlForNavigation(to, window.location.origin);
          return awaitableNavigateRef.current?.({
            ...rest,
            search,
            hash,
            replace: true
          });
        },
        ...mergedProps,
        ...keylessProps,
        children
      }
    ) })
  ] });
}
ClerkProvider.displayName = "ClerkProvider";
const appCss = "/assets/styles-BHzByblj.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const WALAA_LOGO_URL = "/walaa-logo.svg";
const OG_IMAGE_URL = "/og-image.svg";
const SITE_NAME = "ولاء باس";
const SITE_NAME_EN = "WalaaPass";
const appUrl = "http://localhost:8080";
function absoluteUrl(path) {
  const base = appUrl.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
const defaultMeta = {
  title: `${SITE_NAME} | ${SITE_NAME_EN} — كوبونات وبطاقات ولاء داخل Wallet`,
  description: "نظام ذكي لإنشاء كوبونات وبطاقات الولاء والعضويات الرقمية داخل Apple Wallet وGoogle Wallet للمتاجر والعيادات والمطاعم في العراق ودول الخليج.",
  ogImage: absoluteUrl(OG_IMAGE_URL),
  twitterSite: "@WalaaPass"
};
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-[color:var(--background)] px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: WALAA_LOGO_URL, alt: "", className: "h-12 w-12 mx-auto mb-4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-white", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-white", children: "الصفحة غير موجودة" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-[color:var(--muted-foreground)]", children: "الرابط غير صحيح أو تم نقل الصفحة." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-[color:var(--primary)] px-4 py-2 text-sm font-medium text-white",
        children: "العودة للرئيسية"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-[color:var(--background)] px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-white", children: "تعذّر تحميل الصفحة" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-[color:var(--muted-foreground)]", children: "حدث خطأ. جرّب التحديث أو العودة للرئيسية." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-[color:var(--primary)] px-4 py-2 text-sm font-medium text-white",
          children: "إعادة المحاولة"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/",
          className: "inline-flex items-center justify-center rounded-md border border-white/20 px-4 py-2 text-sm text-white",
          children: "الرئيسية"
        }
      )
    ] })
  ] }) });
}
const Route$i = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: defaultMeta.title },
      { name: "description", content: defaultMeta.description },
      { name: "author", content: "WalaaPass" },
      { property: "og:title", content: defaultMeta.title },
      { property: "og:description", content: defaultMeta.description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: defaultMeta.ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: defaultMeta.twitterSite },
      { name: "twitter:title", content: defaultMeta.title },
      { name: "twitter:description", content: defaultMeta.description },
      { name: "twitter:image", content: defaultMeta.ogImage }
    ],
    links: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: WALAA_LOGO_URL },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Tajawal:wght@400;500;700;900&display=swap"
      },
      { rel: "stylesheet", href: appCss }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "ar", dir: "rtl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$i.useRouteContext();
  reactExports.useEffect(() => {
    void import("./sentry-browser-Z4W9nns3.mjs").then((m) => m.initSentry());
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ClerkProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }) });
}
const $$splitComponentImporter$h = () => import("./register-n68DpDqG.mjs");
const Route$h = createFileRoute("/register")({
  component: lazyRouteComponent($$splitComponentImporter$h, "component")
});
const $$splitComponentImporter$g = () => import("./login-DKyZsGjH.mjs");
const Route$g = createFileRoute("/login")({
  component: lazyRouteComponent($$splitComponentImporter$g, "component")
});
const $$splitComponentImporter$f = () => import("./route-BXqaXc8T.mjs");
const Route$f = createFileRoute("/app")({
  component: lazyRouteComponent($$splitComponentImporter$f, "component")
});
const $$splitComponentImporter$e = () => import("./index-CxEzZ_As.mjs");
const Route$e = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "ولاء باس | WalaaPass — خلّي عرضك يبقى في محفظة عميلك"
    }, {
      name: "description",
      content: "نظام عربي ذكي لإنشاء الكوبونات وبطاقات الولاء والعضويات داخل Apple Wallet وGoogle Wallet، مصمم للمتاجر والعيادات والمطاعم في العراق والخليج."
    }, {
      property: "og:title",
      content: "ولاء باس | WalaaPass"
    }, {
      property: "og:description",
      content: "خلّي عرضك يبقى في محفظة عميلك. كوبونات ونقاط وبطاقات ولاء داخل Wallet."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$e, "component")
});
const $$splitComponentImporter$d = () => import("./index-ED5Wuf_2.mjs");
const Route$d = createFileRoute("/app/")({
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const campaignInput = objectType({
  name: stringType().min(1),
  businessType: stringType().min(1),
  businessName: stringType().min(1),
  cardType: enumType(["coupon", "points", "stamps", "vip", "gift"]),
  theme: enumType(["blue", "gold", "purple", "green", "black"]),
  offerText: stringType().min(1),
  logoUrl: stringType().url().optional().nullable()
});
const listCampaigns = createServerFn({
  method: "GET"
}).handler(createSsrRpc("7f56725641a6d757851d016f2576354e067e3f8027441dbf86d08ff1b1496669"));
const getCampaignById = createServerFn({
  method: "GET"
}).inputValidator(objectType({
  id: stringType().uuid()
})).handler(createSsrRpc("6ce02c1435e917d95746a84d2798fd1b29655bb1dd4c98a9df8ea62687f7a8f1"));
const createCampaign = createServerFn({
  method: "POST"
}).inputValidator(campaignInput).handler(createSsrRpc("f92a8f53da9f35c959b577c1145899660ffbb949b8bac1280c7ce1d1e3ac888c"));
const updateCampaign = createServerFn({
  method: "POST"
}).inputValidator(campaignInput.extend({
  id: stringType().uuid()
})).handler(createSsrRpc("35103e13e612db2bb7de16f4279dc69f64e71e199077eb7d40fd01cfb354c49e"));
const publishCampaign = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  id: stringType().uuid()
})).handler(createSsrRpc("0b2936ef86a07bdce44acf35846048d758448f0e87cb4a9e577e1def92223dd2"));
const getPublicCampaign = createServerFn({
  method: "GET"
}).inputValidator(objectType({
  slug: stringType().min(1)
})).handler(createSsrRpc("1569e8062119cbd00b35922535f398dc9fadf7aac3ec846ab6da223daeda57ff"));
createServerFn({
  method: "POST"
}).inputValidator(objectType({
  filename: stringType(),
  base64: stringType(),
  contentType: stringType()
})).handler(createSsrRpc("fffa0e1173b71acd0f461eb2b59b3bb7d0a18e46cdaceed26da232b71916d871"));
const getDashboardStats = createServerFn({
  method: "GET"
}).handler(createSsrRpc("e8c6c4a787f2d344295b6975b7d6e39aff6cfe9c21c23b84d0b77b72502eb99f"));
const getWalletStatus = createServerFn({
  method: "GET"
}).handler(createSsrRpc("5599e38bb9fc428ccfcd692806ea43fcd10a0abd5c98d07eb723340aa4946dcc"));
createServerFn({
  method: "GET"
}).inputValidator(objectType({
  slug: stringType(),
  branchId: stringType().uuid().optional()
})).handler(createSsrRpc("b369ff374110f6a9f583caf667e323efdc455233d8e6520b22f02f3f537ed737"));
const trackPassEvent = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  slug: stringType(),
  eventType: enumType(["view", "install"]),
  branchId: stringType().uuid().optional()
})).handler(createSsrRpc("4c48eeeccff68a359e304a3fa11edf3cb7baf61f309f70fc797fef2c653e5f4f"));
const claimCustomerPass = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  slug: stringType(),
  displayName: stringType().optional(),
  phone: stringType().optional()
})).handler(createSsrRpc("7a689b6905530205c3aa1125da752cb2e1c7e0025124503cbe044d3f52439637"));
const $$splitComponentImporter$c = () => import("../_slug-CvDce6vO.mjs");
const Route$c = createFileRoute("/p/$slug")({
  loader: async ({
    params
  }) => {
    const campaign = await getPublicCampaign({
      data: {
        slug: params.slug
      }
    });
    const wallet = await getWalletStatus();
    return {
      campaign,
      wallet
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("./terms-Bk4XVweH.mjs");
const Route$b = createFileRoute("/legal/terms")({
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./privacy-xU7q12Wd.mjs");
const Route$a = createFileRoute("/legal/privacy")({
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./settings-DTw9fB3B.mjs");
const Route$9 = createFileRoute("/app/settings")({
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./scan-dr4KX01w.mjs");
const Route$8 = createFileRoute("/app/scan")({
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./customers-Uv0d_95A.mjs");
const Route$7 = createFileRoute("/app/customers")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./analytics-EOemmF8r.mjs");
const Route$6 = createFileRoute("/app/analytics")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./stripe-webhook-BTU5dmpx.mjs");
async function handleStripeWebhook(request) {
  const stripe = getStripe();
  const secret = getServerConfig().stripeWebhookSecret;
  if (!stripe || !secret) {
    return new Response("Stripe not configured", {
      status: 501
    });
  }
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");
  if (!sig) return new Response("Missing signature", {
    status: 400
  });
  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, secret);
  } catch {
    return new Response("Invalid signature", {
      status: 400
    });
  }
  const db = getDb();
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orgId = session.metadata?.organizationId;
    const plan = session.metadata?.plan;
    if (orgId && session.customer && plan) {
      await db.update(organizations).set({
        stripeCustomerId: String(session.customer),
        stripeSubscriptionId: session.subscription ? String(session.subscription) : null,
        planTier: plan,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq(organizations.id, orgId));
    }
  }
  if (event.type === "customer.subscription.deleted") {
    const sub = event.data.object;
    const customerId = String(sub.customer);
    await db.update(organizations).set({
      planTier: "starter",
      stripeSubscriptionId: null,
      updatedAt: /* @__PURE__ */ new Date()
    }).where(eq(organizations.stripeCustomerId, customerId));
  }
  return new Response(JSON.stringify({
    received: true
  }), {
    headers: {
      "content-type": "application/json"
    }
  });
}
const Route$5 = createFileRoute("/api/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({
        request
      }) => handleStripeWebhook(request)
    }
  },
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./index-_HxLfi1-.mjs");
const Route$4 = createFileRoute("/app/campaigns/")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./new--ymHYlNJ.mjs");
const Route$3 = createFileRoute("/app/campaigns/new")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./expire-campaigns-BTU5dmpx.mjs");
const Route$2 = createFileRoute("/api/cron/expire-campaigns")({
  server: {
    handlers: {
      GET: async ({
        request
      }) => {
        const authHeader = request.headers.get("authorization");
        const secret = getServerConfig().cronSecret;
        if (!secret || authHeader !== `Bearer ${secret}`) {
          return new Response("Unauthorized", {
            status: 401
          });
        }
        const db = getDb();
        const now = /* @__PURE__ */ new Date();
        const updated = await db.update(campaigns).set({
          status: "archived",
          updatedAt: now
        }).where(and(isNotNull(campaigns.expiresAt), lt(campaigns.expiresAt, now), eq(campaigns.status, "published"))).returning({
          id: campaigns.id
        });
        return new Response(JSON.stringify({
          archived: updated.length
        }), {
          headers: {
            "content-type": "application/json"
          }
        });
      }
    }
  },
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./edit-CpzmnenI.mjs");
const Route$1 = createFileRoute("/app/campaigns/$campaignId/edit")({
  loader: async ({
    params
  }) => {
    const campaign = await getCampaignById({
      data: {
        id: params.campaignId
      }
    });
    return {
      campaign
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./download-BTU5dmpx.mjs");
const Route = createFileRoute("/api/wallet/apple/download")({
  server: {
    handlers: {
      GET: async ({
        request
      }) => {
        const url = new URL(request.url);
        const serial = url.searchParams.get("serial");
        if (!serial) return new Response("Missing serial", {
          status: 400
        });
        const db = getDb();
        const [pass] = await db.select().from(passes).where(eq(passes.appleSerialNumber, serial)).limit(1);
        if (!pass) return new Response("Not found", {
          status: 404
        });
        const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, pass.campaignId)).limit(1);
        if (!campaign) return new Response("Not found", {
          status: 404
        });
        const apple = await generateApplePass(campaign);
        if (!apple?.downloadUrl?.startsWith("data:")) {
          return new Response("Apple Wallet not configured", {
            status: 501
          });
        }
        const base64 = apple.downloadUrl.split(",")[1];
        const buffer = Buffer.from(base64, "base64");
        return new Response(buffer, {
          headers: {
            "content-type": "application/vnd.apple.pkpass",
            "content-disposition": `attachment; filename="${serial}.pkpass"`
          }
        });
      }
    }
  },
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const RegisterRoute = Route$h.update({
  id: "/register",
  path: "/register",
  getParentRoute: () => Route$i
});
const LoginRoute = Route$g.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$i
});
const AppRouteRoute = Route$f.update({
  id: "/app",
  path: "/app",
  getParentRoute: () => Route$i
});
const IndexRoute = Route$e.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$i
});
const AppIndexRoute = Route$d.update({
  id: "/",
  path: "/",
  getParentRoute: () => AppRouteRoute
});
const PSlugRoute = Route$c.update({
  id: "/p/$slug",
  path: "/p/$slug",
  getParentRoute: () => Route$i
});
const LegalTermsRoute = Route$b.update({
  id: "/legal/terms",
  path: "/legal/terms",
  getParentRoute: () => Route$i
});
const LegalPrivacyRoute = Route$a.update({
  id: "/legal/privacy",
  path: "/legal/privacy",
  getParentRoute: () => Route$i
});
const AppSettingsRoute = Route$9.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => AppRouteRoute
});
const AppScanRoute = Route$8.update({
  id: "/scan",
  path: "/scan",
  getParentRoute: () => AppRouteRoute
});
const AppCustomersRoute = Route$7.update({
  id: "/customers",
  path: "/customers",
  getParentRoute: () => AppRouteRoute
});
const AppAnalyticsRoute = Route$6.update({
  id: "/analytics",
  path: "/analytics",
  getParentRoute: () => AppRouteRoute
});
const ApiStripeWebhookRoute = Route$5.update({
  id: "/api/stripe-webhook",
  path: "/api/stripe-webhook",
  getParentRoute: () => Route$i
});
const AppCampaignsIndexRoute = Route$4.update({
  id: "/campaigns/",
  path: "/campaigns/",
  getParentRoute: () => AppRouteRoute
});
const AppCampaignsNewRoute = Route$3.update({
  id: "/campaigns/new",
  path: "/campaigns/new",
  getParentRoute: () => AppRouteRoute
});
const ApiCronExpireCampaignsRoute = Route$2.update({
  id: "/api/cron/expire-campaigns",
  path: "/api/cron/expire-campaigns",
  getParentRoute: () => Route$i
});
const AppCampaignsCampaignIdEditRoute = Route$1.update({
  id: "/campaigns/$campaignId/edit",
  path: "/campaigns/$campaignId/edit",
  getParentRoute: () => AppRouteRoute
});
const ApiWalletAppleDownloadRoute = Route.update({
  id: "/api/wallet/apple/download",
  path: "/api/wallet/apple/download",
  getParentRoute: () => Route$i
});
const AppRouteRouteChildren = {
  AppAnalyticsRoute,
  AppCustomersRoute,
  AppScanRoute,
  AppSettingsRoute,
  AppIndexRoute,
  AppCampaignsNewRoute,
  AppCampaignsIndexRoute,
  AppCampaignsCampaignIdEditRoute
};
const AppRouteRouteWithChildren = AppRouteRoute._addFileChildren(
  AppRouteRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  AppRouteRoute: AppRouteRouteWithChildren,
  LoginRoute,
  RegisterRoute,
  ApiStripeWebhookRoute,
  LegalPrivacyRoute,
  LegalTermsRoute,
  PSlugRoute,
  ApiCronExpireCampaignsRoute,
  ApiWalletAppleDownloadRoute
};
const routeTree = Route$i._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$c as R,
  WALAA_LOGO_URL as W,
  claimCustomerPass as a,
  Route$1 as b,
  createSsrRpc as c,
  createCampaign as d,
  getDashboardStats as g,
  listCampaigns as l,
  publishCampaign as p,
  router as r,
  trackPassEvent as t,
  updateCampaign as u
};
