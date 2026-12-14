import { mulberry32, normal, quantile, mean } from "./rng";

/**
 * Synthetic limit-order-book replay (snapshot model with sequence numbers).
 * Educational only: never connects to a real market.
 */
export type ScenarioKey = "normal" | "thin" | "volatile" | "degraded";
export type Level = { price: number; size: number };
export type Snapshot = { seq: number; mid: number; bids: Level[]; asks: Level[]; dropped: boolean; latencyUs: number };

type ScenarioParams = { spreadTicks: number; depth: number; volTicks: number; dropRate: number; latMedianUs: number; tailProb: number; tailUs: number };

export const SCENARIOS: Record<ScenarioKey, ScenarioParams & { es: string; en: string }> = {
  normal: { es: "Liquidez normal", en: "Normal liquidity", spreadTicks: 1, depth: 900, volTicks: 0.6, dropRate: 0, latMedianUs: 40, tailProb: 0.005, tailUs: 400 },
  thin: { es: "Liquidez reducida", en: "Thin liquidity", spreadTicks: 3, depth: 220, volTicks: 0.9, dropRate: 0, latMedianUs: 45, tailProb: 0.01, tailUs: 600 },
  volatile: { es: "Volatilidad alta", en: "High volatility", spreadTicks: 2, depth: 500, volTicks: 2.4, dropRate: 0.002, latMedianUs: 60, tailProb: 0.03, tailUs: 1500 },
  degraded: { es: "Feed degradado", en: "Degraded feed", spreadTicks: 2, depth: 600, volTicks: 1.0, dropRate: 0.06, latMedianUs: 120, tailProb: 0.08, tailUs: 5000 },
};

export const TICK = 0.01;
const LEVELS = 10;
const round = (p: number) => Math.round(p / TICK) * TICK;

export function generateReplay(scenario: ScenarioKey, steps: number, seed = 42): Snapshot[] {
  const p = SCENARIOS[scenario];
  const rand = mulberry32(seed);
  let mid = 100;
  const out: Snapshot[] = [];
  for (let i = 0; i < steps; i++) {
    mid = Math.max(1, mid + normal(rand) * p.volTicks * TICK);
    const widen = scenario === "volatile" && rand() < 0.15 ? 2 : 0;
    const half = ((p.spreadTicks + widen) * TICK) / 2;
    const bestBid = round(mid - half);
    const bestAsk = Math.max(round(mid + half), bestBid + TICK);
    const tilt = normal(rand) * 0.35; // order-flow imbalance driver
    const bids: Level[] = [];
    const asks: Level[] = [];
    for (let l = 0; l < LEVELS; l++) {
      const shape = 1 + l * 0.18;
      bids.push({ price: round(bestBid - l * TICK), size: Math.max(1, Math.round(p.depth * shape * (0.6 + rand() * 0.8) * (1 + tilt))) });
      asks.push({ price: round(bestAsk + l * TICK), size: Math.max(1, Math.round(p.depth * shape * (0.6 + rand() * 0.8) * (1 - tilt))) });
    }
    const base = Math.exp(Math.log(p.latMedianUs) + normal(rand) * 0.35);
    const latencyUs = rand() < p.tailProb ? base + -Math.log(Math.max(rand(), 1e-9)) * p.tailUs : base;
    out.push({ seq: i + 1, mid: (bestBid + bestAsk) / 2, bids, asks, dropped: rand() < p.dropRate, latencyUs });
  }
  return out;
}

export const spread = (s: Snapshot) => s.asks[0].price - s.bids[0].price;
export const spreadBps = (s: Snapshot) => (spread(s) / s.mid) * 1e4;
export const imbalance = (s: Snapshot) => (s.bids[0].size - s.asks[0].size) / (s.bids[0].size + s.asks[0].size);
/** Microprice: size-weighted top of book (weights cross-side). */
export const microprice = (s: Snapshot) =>
  (s.asks[0].price * s.bids[0].size + s.bids[0].price * s.asks[0].size) / (s.bids[0].size + s.asks[0].size);
export const depthTop = (s: Snapshot, n = 5) => s.bids.slice(0, n).reduce((a, l) => a + l.size, 0) + s.asks.slice(0, n).reduce((a, l) => a + l.size, 0);

/** Pre-trade risk gate (mirrors engine/rust risk_gate). Returns reason when rejected. */
export type GateLimits = { maxOrderQty: number; collarBps: number; maxLatencyUs: number; killSwitch: boolean };
export function preTradeCheck(qty: number, limitPrice: number, snap: Snapshot, lim: GateLimits): string | null {
  if (lim.killSwitch) return "kill_switch";
  if (snap.dropped) return "stale_data";
  if (snap.latencyUs > lim.maxLatencyUs) return "latency_breach";
  if (qty <= 0 || qty > lim.maxOrderQty) return "max_order_size";
  if (Math.abs(limitPrice - snap.mid) / snap.mid * 1e4 > lim.collarBps) return "price_collar";
  return null;
}

/** Walk the ask side for a marketable buy. Returns filled qty and VWAP. */
export function sweepAsks(snap: Snapshot, qty: number, limitPrice: number): { filled: number; vwap: number } {
  let left = qty; let cost = 0;
  for (const l of snap.asks) {
    if (l.price > limitPrice + 1e-9 || left <= 0) break;
    const take = Math.min(left, l.size);
    cost += take * l.price; left -= take;
  }
  const filled = qty - left;
  return { filled, vwap: filled > 0 ? cost / filled : NaN };
}

export type ExecResult = {
  filled: number; parent: number; vwap: number; arrivalMid: number; slippageBps: number;
  passivePosted: number; passiveFilled: number; fillRatio: number; rejections: Record<string, number>;
};

/**
 * Executes a synthetic parent BUY order in `slices` children.
 * mode "aggressive": marketable children; "passive": post half at bid, sweep remainder.
 */
export function executeParent(replay: Snapshot[], parent: number, slices: number, mode: "aggressive" | "passive", lim: GateLimits, seed = 7): ExecResult {
  const rand = mulberry32(seed);
  const arrivalMid = replay[0].mid;
  const child = Math.ceil(parent / slices);
  const every = Math.max(1, Math.floor(replay.length / slices));
  let filled = 0; let cost = 0; let passivePosted = 0; let passiveFilled = 0; let carry = 0;
  const rejections: Record<string, number> = {};
  for (let i = 0; i < replay.length && filled < parent; i += every) {
    const snap = replay[i];
    const want = Math.min(child + carry, parent - filled);
    const collarPrice = snap.asks[0].price + 3 * TICK;
    const reason = preTradeCheck(want, collarPrice, snap, lim);
    if (reason) { rejections[reason] = (rejections[reason] ?? 0) + 1; carry = want; continue; }
    carry = 0;
    let remaining = want;
    if (mode === "passive") {
      const post = Math.floor(want / 2);
      passivePosted += post;
      // Fill probability rises when sell pressure dominates (negative imbalance).
      const pFill = Math.min(0.95, Math.max(0.05, 0.45 - imbalance(snap) * 0.5));
      const got = rand() < pFill ? post : Math.floor(post * rand() * 0.5);
      passiveFilled += got; filled += got; cost += got * snap.bids[0].price; remaining -= got;
    }
    const sw = sweepAsks(snap, remaining, collarPrice);
    filled += sw.filled; if (sw.filled > 0) cost += sw.filled * sw.vwap;
    carry = remaining - sw.filled;
  }
  const vwap = filled > 0 ? cost / filled : NaN;
  return {
    filled, parent, vwap, arrivalMid,
    slippageBps: filled > 0 ? ((vwap - arrivalMid) / arrivalMid) * 1e4 : NaN,
    passivePosted, passiveFilled, fillRatio: passivePosted > 0 ? passiveFilled / passivePosted : NaN, rejections,
  };
}

export function latencyStats(replay: Snapshot[]) {
  const xs = replay.map((s) => s.latencyUs).sort((a, b) => a - b);
  const p50 = quantile(xs, 0.5);
  return { p50, p95: quantile(xs, 0.95), p99: quantile(xs, 0.99), p999: quantile(xs, 0.999), jitter: quantile(xs, 0.99) - p50 };
}

export function feedStats(replay: Snapshot[]) {
  const gaps = replay.filter((s) => s.dropped).length;
  return { messages: replay.length, gaps, gapRate: gaps / replay.length, avgSpreadBps: mean(replay.map(spreadBps)), avgDepth: mean(replay.map((s) => depthTop(s))) };
}
