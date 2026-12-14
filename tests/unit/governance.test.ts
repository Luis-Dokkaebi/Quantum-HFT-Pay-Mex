import { describe, it, expect } from "vitest";
import { reconcile, SKU_CASES, normalize } from "@/lib/sim/reconcile";
import { exposures, EDGES } from "@/lib/sim/riskGraph";
import { runResearch, nullMaxSharpe } from "@/lib/sim/research";
import { runDoc, extract, DOCS, fnv1a, auditChain } from "@/lib/sim/docPipeline";

describe("sheaf-style reconciliation", () => {
  it("glues observations that only differ by unit", () => {
    const r = reconcile(SKU_CASES.units.obs);
    expect(r.escalate).toBe(false);
    expect(r.verdicts.every((v) => v.kind === "glued")).toBe(true);
  });
  it("proposes a value when 3 of 4 agree and names the dissenter", () => {
    const v = reconcile(SKU_CASES.typo.obs).verdicts.find((x) => x.attr === "weightKg")!;
    expect(v.kind).toBe("proposed");
    if (v.kind === "proposed") expect(v.dissent).toEqual(["OMS"]);
  });
  it("escalates to a person on a 2–2 split (obstruction)", () => {
    const r = reconcile(SKU_CASES.conflict.obs);
    expect(r.escalate).toBe(true);
    expect(r.verdicts.find((x) => x.attr === "unitsPerCase")!.kind).toBe("obstruction");
  });
  it("normalizes dimensions orientation-independently", () => {
    const a = normalize({ ...SKU_CASES.units.obs[0], dims: [12, 30, 20] });
    expect(a.dimsCm).toEqual([30, 20, 12]);
  });
});

describe("risk graph", () => {
  it("direct exposure equals portfolio edges", () => {
    const e = exposures();
    const direct = EDGES.filter((x) => x.from === "P").reduce((a, x) => a + x.weight, 0);
    expect(["A1", "A2", "A3"].reduce((a, k) => a + e.get(k)!.direct, 0)).toBeCloseTo(direct);
  });
  it("finds indirect exposure to a bank not held directly", () => {
    const b1 = exposures().get("B1")!;
    expect(b1.direct).toBe(0);
    // 4.0×0.8×0.6 (via exchange) + 4.0×0.2×0.5 + 3.0×1.0×0.5 (via custodian)
    expect(b1.indirect).toBeCloseTo(1.92 + 0.4 + 1.5, 6);
  });
});

describe("quant research OS", () => {
  it("blocks leaked strategies before backtest", () => {
    const r = runResearch({ trials: 5, leakage: true, periods: 500, seed: 3 });
    expect(r.checks.leakageSuspected).toBe(true);
    expect(r.blockedAt).toBe(2);
  });
  it("does not approve data-mined noise", () => {
    const r = runResearch({ trials: 200, leakage: false, periods: 500, seed: 3 });
    expect(r.blockedAt).not.toBeNull();
  });
  it("null max Sharpe grows with trials", () => {
    expect(nullMaxSharpe(100, 500)).toBeGreaterThan(nullMaxSharpe(10, 500));
    expect(nullMaxSharpe(1, 500)).toBe(0);
  });
});

describe("document pipeline", () => {
  it("auto-validates a clean invoice", () => expect(runDoc("clean").decision).toBe("auto_ok"));
  it("routes a total mismatch to human review", () => {
    const r = runDoc("mismatch");
    expect(r.decision).toBe("human_review");
    expect(r.failed.map((c) => c.id)).toContain("total");
  });
  it("detects invalid date, tax id and unknown supplier", () => {
    const ids = runDoc("unknown").failed.map((c) => c.id);
    expect(ids).toEqual(expect.arrayContaining(["date", "taxid", "supplier"]));
  });
  it("extracts line items", () => expect(extract(DOCS.clean).lines).toHaveLength(2));
  it("audit chain links hashes", () => {
    const c = auditChain(["a", "b"]);
    expect(c[1].prev).toBe(c[0].hash);
    expect(fnv1a("a")).toMatch(/^[0-9a-f]{8}$/);
  });
});
