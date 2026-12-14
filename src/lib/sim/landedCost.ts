/**
 * Landed cost estimator (Demo 2). Illustrative rates only: NOT a quote and NOT a
 * definitive customs classification. Taxes are estimates for discussion.
 */
export type LandedInput = {
  unitPriceUsd: number; qty: number; moq: number; fxUsdMxn: number;
  freightUsd: number; insuranceRatePct: number; dutyRatePct: number;
  dtaRatePct: number; ivaRatePct: number; delayDays: number; carryingCostPctYear: number;
};

export const LANDED_DEFAULTS: LandedInput = {
  unitPriceUsd: 4.2, qty: 5000, moq: 3000, fxUsdMxn: 18.5, freightUsd: 2600,
  insuranceRatePct: 0.4, dutyRatePct: 15, dtaRatePct: 0.8, ivaRatePct: 16, delayDays: 0, carryingCostPctYear: 18,
};

export type LandedResult = {
  moqOk: boolean; goodsMxn: number; freightMxn: number; insuranceMxn: number; customsValueMxn: number;
  dutyMxn: number; dtaMxn: number; ivaMxn: number; delayCostMxn: number;
  totalMxn: number; totalExIvaMxn: number; unitMxn: number; unitExIvaMxn: number;
};

export function landedCost(i: LandedInput): LandedResult {
  if (i.qty <= 0 || i.unitPriceUsd < 0 || i.fxUsdMxn <= 0) throw new Error("invalid_input");
  const goodsMxn = i.unitPriceUsd * i.qty * i.fxUsdMxn;
  const freightMxn = i.freightUsd * i.fxUsdMxn;
  const insuranceMxn = (goodsMxn + freightMxn) * (i.insuranceRatePct / 100);
  const customsValueMxn = goodsMxn + freightMxn + insuranceMxn; // CIF-style base (illustrative)
  const dutyMxn = customsValueMxn * (i.dutyRatePct / 100);
  const dtaMxn = customsValueMxn * (i.dtaRatePct / 100);
  const ivaMxn = (customsValueMxn + dutyMxn + dtaMxn) * (i.ivaRatePct / 100);
  const delayCostMxn = (customsValueMxn + dutyMxn) * (i.carryingCostPctYear / 100) * (i.delayDays / 365);
  const totalExIvaMxn = customsValueMxn + dutyMxn + dtaMxn + delayCostMxn;
  const totalMxn = totalExIvaMxn + ivaMxn;
  return {
    moqOk: i.qty >= i.moq, goodsMxn, freightMxn, insuranceMxn, customsValueMxn, dutyMxn, dtaMxn, ivaMxn, delayCostMxn,
    totalMxn, totalExIvaMxn, unitMxn: totalMxn / i.qty, unitExIvaMxn: totalExIvaMxn / i.qty,
  };
}
