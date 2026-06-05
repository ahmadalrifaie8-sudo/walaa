import { u as useAuth, S as SignUp$1, a as useRoutingProps, b as SignIn$1, U as UserProfile, O as OrganizationProfile, c as OrganizationList } from "../_libs/clerk__react.mjs";
import { e as useNavigate, g as useParams, f as useLocation } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
var usePathnameWithoutSplatRouteParams = () => {
  const { _splat } = useParams({
    strict: false
  });
  const { pathname } = useLocation();
  const splatRouteParam = _splat || "";
  const path = pathname.replace(splatRouteParam, "").replace(/\/$/, "").replace(/^\//, "").trim();
  const computedPath = `/${path}`;
  const stablePath = reactExports.useRef(computedPath);
  return stablePath.current;
};
Object.assign(
  (props) => {
    const path = usePathnameWithoutSplatRouteParams();
    return /* @__PURE__ */ jsxRuntimeExports.jsx(UserProfile, { ...useRoutingProps("UserProfile", props, { path }) });
  },
  { ...UserProfile }
);
Object.assign(
  (props) => {
    const path = usePathnameWithoutSplatRouteParams();
    return /* @__PURE__ */ jsxRuntimeExports.jsx(OrganizationProfile, { ...useRoutingProps("OrganizationProfile", props, { path }) });
  },
  { ...OrganizationProfile }
);
Object.assign(
  (props) => {
    const path = usePathnameWithoutSplatRouteParams();
    return /* @__PURE__ */ jsxRuntimeExports.jsx(OrganizationList, { ...useRoutingProps("OrganizationList", props, { path }) });
  },
  { ...OrganizationList }
);
var SignIn = (props) => {
  const path = usePathnameWithoutSplatRouteParams();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SignIn$1, { ...useRoutingProps("SignIn", props, { path }) });
};
var SignUp = (props) => {
  const path = usePathnameWithoutSplatRouteParams();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SignUp$1, { ...useRoutingProps("SignUp", props, { path }) });
};
function RedirectIfSignedIn({ children, redirectTo = "/app" }) {
  const { isLoaded, isSignedIn } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (isLoaded && isSignedIn) {
      void navigate({ to: redirectTo });
    }
  }, [isLoaded, isSignedIn, navigate, redirectTo]);
  if (!isLoaded) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[color:var(--background)] flex items-center justify-center text-white/60", children: "جاري التحميل..." });
  }
  if (isSignedIn) {
    return null;
  }
  return children;
}
export {
  RedirectIfSignedIn as R,
  SignUp as S,
  SignIn as a
};
