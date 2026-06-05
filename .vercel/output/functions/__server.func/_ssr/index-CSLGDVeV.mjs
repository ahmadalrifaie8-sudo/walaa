import { b as buildErrorThrower } from "../_libs/clerk__shared.mjs";
var isClient = () => typeof window !== "undefined";
var errorThrower = buildErrorThrower({
  packageName: "@clerk/tanstack-react-start"
});
export {
  errorThrower as e,
  isClient as i
};
