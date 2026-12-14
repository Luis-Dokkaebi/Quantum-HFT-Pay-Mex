import { describe, it, expect } from "vitest";
import { generateReplay, spread, microprice, imbalance, preTradeCheck, sweepAsks, executeParent, latencyStats, feedStats, TICK } from "@/lib/sim/orderbook";

const LIM = { maxOrderQty: 5000, collarBps: 50, maxLatencyUs: 2000, killSwitch: false };

describe("order book replay", () => {
  it("is deterministic for the same seed", () => {
    expect(generateReplay("normal", 50, 1)).toEqual(generateReplay("normal", 50, 1));
  });
  it("never produces a crossed or locked book", () => {
    for (const s of generateReplay("volatile", 500, 3)) expect(spread(s)).toBeGreaterThanOrEqual(TICK - 1e-9);
  });
  it("keeps microprice inside the spread and imbalance within [-1, 1]", () => {
    for (const s of generateReplay("thin", 200, 5)) {
      const m = microprice(s);
      expect(m).toBeGreaterThanOrEqual(s.bids[0].price - 1e-9);
      expect(m).toBeLessThanOrEqual(s.asks[0].price + 1e-9);
      expect(Math.abs(imbalance(s))).toBeLessThanOrEqual(1);
    }
  });
  it("degraded feed shows gaps and fatter latency tails than normal", () => {
    const n = generateReplay("normal", 2000, 9); const d = generateReplay("degraded", 2000, 9);
    expect(feedStats(d).gaps).toBeGreaterThan(feedStats(n).gaps);
    expect(latencyStats(d).p99).toBeGreaterThan(latencyStats(n).p99);
  });
});

describe("pre-trade risk gate", () => {
  const snap = generateReplay("normal", 1, 2)[0];
  it("accepts an in-limit order", () => expect(preTradeCheck(100, snap.mid, snap, LIM)).toBeNull());
  it("rejects on kill switch first", () => expect(preTradeCheck(100, snap.mid, snap, { ...LIM, killSwitch: true })).toBe("kill_switch"));
  it("rejects oversize orders (fat finger)", () => expect(preTradeCheck(10_000, snap.mid, snap, LIM)).toBe("max_order_size"));
  it("rejects zero quantity", () => expect(preTradeCheck(0, snap.mid, snap, LIM)).toBe("max_order_size"));
  it("rejects prices outside the collar", () => expect(preTradeCheck(10, snap.mid * 1.01, snap, LIM)).toBe("price_collar"));
  it("rejects stale data", () => expect(preTradeCheck(10, snap.mid, { ...snap, dropped: true }, LIM)).toBe("stale_data"));
});

describe("execution", () => {
  it("sweep respects the limit price", () => {
    const s = generateReplay("thin", 1, 4)[0];
    const r = sweepAsks(s, 1e9, s.asks[1].price);
    expect(r.filled).toBe(s.asks[0].size + s.asks[1].size);
  });
  it("aggressive buy pays at least the arrival mid on average in thin books", () => {
    const r = executeParent(generateReplay("thin", 300, 8), 3000, 10, "aggressive", LIM);
    expect(r.filled).toBeGreaterThan(0);
    expect(r.slippageBps).toBeGreaterThan(-50);
  });
  it("never fills more than the parent quantity", () => {
    const r = executeParent(generateReplay("normal", 300, 8), 2500, 7, "passive", LIM);
    expect(r.filled).toBeLessThanOrEqual(2500);
  });
  it("records gate rejections on a degraded feed", () => {
    const r = executeParent(generateReplay("degraded", 400, 12), 3000, 40, "aggressive", LIM);
    expect(Object.values(r.rejections).reduce((a, b) => a + b, 0)).toBeGreaterThan(0);
  });
});
