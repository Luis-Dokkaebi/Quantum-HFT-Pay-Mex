import { mulberry32, normal, quantile, mean } from "./rng";

/** FX Shield scenarios (Demo 3). Educational simulation: not advice or execution. */
export type FxInput = { amountUsd: number; spot: number; days: number; volPct: number; rateMxPct: number; rateUsPct: number };
export const FX_DEFAULTS: FxInput = { amountUsd: 250000, spot: 18.5, days: 90, volPct: 13, rateMxPct: 9.5, rateUsPct: 4.25 };

/** Abramowitz–Stegun normal CDF approximation (|err| < 7.5e-8). */
export function normCdf(x: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989422804014327 * Math.exp(-x * x / 2);
  const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x >= 0 ? 1 - p : p;
}

export function forwardRate(i: FxInput): number {
  const T = i.days / 365;
  return i.spot * Math.exp((i.rateMxPct / 100 - i.rateUsPct / 100) * T);
}

/** Garman–Kohlhagen call on USD (MXN per USD). */
export function callPremium(i: FxInput, strike: number): number {
  const T = i.days / 365; const s = i.volPct / 100;
  if (T <= 0 || s <= 0) return Math.max(forwardRate(i) - strike, 0);
  const rd = i.rateMxPct / 100; const rf = i.rateUsPct / 100;
  const d1 = (Math.log(i.spot / strike) + (rd - rf + (s * s) / 2) * T) / (s * Math.sqrt(T));
  const d2 = d1 - s * Math.sqrt(T);
  return i.spot * Math.exp(-rf * T) * normCdf(d1) - strike * Math.exp(-rd * T) * normCdf(d2);
}

export type FxAlternative = { key: "none" | "forward" | "half" | "cap"; p50: number; p95: number; es95: number; upfront: number };

/** Simulated MXN cost distribution for each conceptual alternative. */
export function fxScenarios(i: FxInput, paths = 4000, seed = 11) {
  const rand = mulberry32(seed);
  const T = i.days / 365; const s = i.volPct / 100; const F = forwardRate(i);
  const strike = F; const prem = callPremium(i, strike);
  const sims: Record<FxAlternative["key"], number[]> = { none: [], forward: [], half: [], cap: [] };
  for (let k = 0; k < paths; k++) {
    const st = F * Math.exp(-0.5 * s * s * T + s * Math.sqrt(T) * normal(rand));
    sims.none.push(i.amountUsd * st);
    sims.forward.push(i.amountUsd * F);
    sims.half.push(i.amountUsd * (0.5 * F + 0.5 * st));
    sims.cap.push(i.amountUsd * (Math.min(st, strike) + prem));
  }
  const summarize = (key: FxAlternative["key"]): FxAlternative => {
    const xs = [...sims[key]].sort((a, b) => a - b);
    const p95 = quantile(xs, 0.95);
    const tail = xs.filter((x) => x >= p95);
    return { key, p50: quantile(xs, 0.5), p95, es95: mean(tail), upfront: key === "cap" ? prem * i.amountUsd : 0 };
  };
  const zs = [-1.645, 0, 1.645, 2.326];
  const fan = zs.map((z) => ({ z, rate: F * Math.exp(-0.5 * s * s * T + s * Math.sqrt(T) * z) }));
  return { forward: F, strike, premiumPerUsd: prem, spotCostMxn: i.amountUsd * i.spot, fan, alternatives: (["none", "forward", "half", "cap"] as const).map(summarize) };
}
