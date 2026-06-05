import { describe, expect, it } from "vitest";

import { getPlanLimits } from "./plans";

describe("getPlanLimits", () => {
  it("limits starter campaigns", () => {
    expect(getPlanLimits("starter").campaigns).toBe(1);
  });
  it("allows more on growth", () => {
    expect(getPlanLimits("growth").campaigns).toBe(10);
  });
});
