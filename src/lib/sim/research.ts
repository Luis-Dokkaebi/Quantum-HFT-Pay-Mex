import { mulberry32, normal, mean, stdev } from "./rng";

/**
 * Quant Research OS pipeline (Demo 4). Synthetic market with NO real edge:
 * any in-sample performance comes from selection bias or leakage, which the
 * pipeline must catch before approval.
 */
export const RESEARCH_STEPS = [
  { es: "Hipótesis", en: "Hypothesis" }, { es: "Dataset", en: "Dataset" }, { es: "Limpieza", en: "Cleaning" },
  { es: "Experimento", en: "Experiment" }, { es: "Backtest", en: "Backtest" }, { es: "Walk-forward", en: "Walk-forward" },
  { es: "Fuera de muestra", en: "Out-of-sample" }, { es: "Stress test", en: "Stress test" }, { es: "Revisión", en: "Review" }, { es: "Aprobación", en: "Approval" },
] as const;

export type ResearchInput = { trials: number; leakage: boolean; periods: number; seed: number };
const ANN = Math.sqrt(252);
export const sharpe = (r: number[]) => { const s = stdev(r); return s === 0 ? 0 : (mean(r) / s) * ANN; };

/** Expected max annualized Sharpe of N independent zero-edge strategies (approx.). */
export const nullMaxSharpe = (trials: number, periods: number) =>
  trials <= 1 ? 0 : Math.sqrt(2 * Math.log(trials)) * (ANN / Math.sqrt(periods));

export function runResearch({ trials, leakage, periods, seed }: ResearchInput) {
  const rand = mulberry32(seed);
  const total = periods * 2;
  const mkt = Array.from({ length: total + 1 }, () => normal(rand) * 0.01);
  // Candidate signals: pure noise; with leakage, signal peeks at the next return.
  const signals = Array.from({ length: trials }, () => Array.from({ length: total }, (_, t) => normal(rand) + (leakage ? 0.8 * mkt[t + 1] / 0.01 : 0)));
  const pnl = (sig: number[], from: number, to: number, lag = 0) => {
    const r: number[] = [];
    for (let t = from; t < to - lag; t++) r.push(Math.sign(sig[t]) * mkt[t + 1 + lag]);
    return r;
  };
  let best = 0; let bestIs = -Infinity;
  signals.forEach((s, k) => { const sh = sharpe(pnl(s, 0, periods)); if (sh > bestIs) { bestIs = sh; best = k; } });
  const isSharpe = bestIs;
  const oosSharpe = sharpe(pnl(signals[best], periods, total));
  const lagSharpe = sharpe(pnl(signals[best], 0, periods, 1));
  const nullMax = nullMaxSharpe(trials, periods);
  const checks = {
    leakageSuspected: isSharpe > 1 && lagSharpe < isSharpe * 0.3,
    selectionBias: isSharpe <= nullMax * 1.25,
    oosCollapse: oosSharpe < isSharpe * 0.5,
  };
  // Step index where the pipeline blocks (null = reaches human approval).
  const blockedAt = checks.leakageSuspected ? 2 : checks.oosCollapse ? 6 : checks.selectionBias ? 8 : null;
  return { isSharpe, oosSharpe, lagSharpe, nullMax, checks, blockedAt, bestTrial: best + 1 };
}
