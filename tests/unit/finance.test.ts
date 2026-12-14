import { describe, it, expect } from "vitest";
import { landedCost, LANDED_DEFAULTS } from "@/lib/sim/landedCost";
import { fxScenarios, forwardRate, normCdf, callPremium, FX_DEFAULTS } from "@/lib/sim/fx";

describe("landed cost", () => {
  it("adds components consistently", () => {
    const r = landedCost(LANDED_DEFAULTS);
    expect(r.totalMxn).toBeCloseTo(r.customsValueMxn + r.dutyMxn + r.dtaMxn + r.ivaMxn + r.delayCostMxn, 6);
    expect(r.unitMxn * LANDED_DEFAULTS.qty).toBeCloseTo(r.totalMxn, 6);
  });
  it("delay increases cost; higher FX increases cost", () => {
    const a = landedCost(LANDED_DEFAULTS);
    expect(landedCost({ ...LANDED_DEFAULTS, delayDays: 30 }).totalMxn).toBeGreaterThan(a.totalMxn);
    expect(landedCost({ ...LANDED_DEFAULTS, fxUsdMxn: 20 }).totalMxn).toBeGreaterThan(a.totalMxn);
  });
  it("flags MOQ shortfall", () => expect(landedCost({ ...LANDED_DEFAULTS, qty: 100 }).moqOk).toBe(false));
  it("rejects invalid input", () => expect(() => landedCost({ ...LANDED_DEFAULTS, qty: 0 })).toThrow("invalid_input"));
});

describe("fx", () => {
  it("normCdf matches known values", () => {
    expect(normCdf(0)).toBeCloseTo(0.5, 6);
    expect(normCdf(1.96)).toBeCloseTo(0.975, 3);
  });
  it("forward reflects interest differential (MXN rate > USD rate ⇒ F > S)", () => {
    expect(forwardRate(FX_DEFAULTS)).toBeGreaterThan(FX_DEFAULTS.spot);
  });
  it("call premium is positive and below spot", () => {
    const p = callPremium(FX_DEFAULTS, forwardRate(FX_DEFAULTS));
    expect(p).toBeGreaterThan(0); expect(p).toBeLessThan(FX_DEFAULTS.spot);
  });
  it("forward has no dispersion; unhedged tail exceeds forward", () => {
    const r = fxScenarios(FX_DEFAULTS);
    const none = r.alternatives.find((a) => a.key === "none")!;
    const fwd = r.alternatives.find((a) => a.key === "forward")!;
    expect(fwd.p95).toBeCloseTo(fwd.p50, 6);
    expect(none.es95).toBeGreaterThan(fwd.es95);
  });
});
