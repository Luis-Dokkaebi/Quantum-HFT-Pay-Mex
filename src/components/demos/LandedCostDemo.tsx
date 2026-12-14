"use client";
import { useMemo, useState } from "react";
import { landedCost, LANDED_DEFAULTS, type LandedInput } from "@/lib/sim/landedCost";
import { SimNotice, L, Metric, mxn, fmt } from "./SimNotice";

type Field = { k: keyof LandedInput; es: string; en: string; min: number; max: number; step: number };
const FIELDS: Field[] = [
  { k: "fxUsdMxn", es: "Tipo de cambio USD/MXN", en: "USD/MXN rate", min: 15, max: 25, step: 0.05 },
  { k: "freightUsd", es: "Flete marítimo (USD)", en: "Ocean freight (USD)", min: 500, max: 12000, step: 100 },
  { k: "delayDays", es: "Días de retraso", en: "Delay days", min: 0, max: 90, step: 1 },
  { k: "qty", es: "Cantidad (u)", en: "Quantity (u)", min: 500, max: 20000, step: 500 },
  { k: "unitPriceUsd", es: "Precio unitario (USD)", en: "Unit price (USD)", min: 0.5, max: 20, step: 0.1 },
  { k: "dutyRatePct", es: "Arancel estimado (%)", en: "Estimated duty (%)", min: 0, max: 35, step: 1 },
];

export function LandedCostDemo() {
  const [inp, setInp] = useState<LandedInput>(LANDED_DEFAULTS);
  const r = useMemo(() => landedCost(inp), [inp]);
  const parts = [
    { es: "Mercancía", en: "Goods", v: r.goodsMxn, c: "#1b3863" },
    { es: "Flete", en: "Freight", v: r.freightMxn, c: "#4fa3e0" },
    { es: "Seguro ilustrativo", en: "Illustrative insurance", v: r.insuranceMxn, c: "#6a3fb0" },
    { es: "Arancel estimado", en: "Estimated duty", v: r.dutyMxn, c: "#b7791f" },
    { es: "DTA estimado", en: "Estimated DTA", v: r.dtaMxn, c: "#5b6270" },
    { es: "Costo de retraso", en: "Delay cost", v: r.delayCostMxn, c: "#b4373a" },
  ];
  const total = parts.reduce((a, p) => a + p.v, 0);
  return (
    <div className="card">
      <SimNotice />
      <p className="mb0"><small><L es="Producto sintético: “Conector USB-C” · proveedor demo en Shenzhen · MOQ 3,000 u · Incoterm FOB. No es cotización ni clasificación aduanera definitiva." en="Synthetic product: “USB-C connector” · demo supplier in Shenzhen · MOQ 3,000 u · FOB. Not a quote nor a definitive customs classification." /></small></p>
      <div className="controls">
        {FIELDS.map((f) => (
          <label key={f.k}><L es={`${f.es}: ${fmt(inp[f.k], f.step < 1 ? 2 : 0)}`} en={`${f.en}: ${fmt(inp[f.k], f.step < 1 ? 2 : 0)}`} />
            <input type="range" min={f.min} max={f.max} step={f.step} value={inp[f.k]} onChange={(e) => setInp({ ...inp, [f.k]: Number(e.target.value) })} />
          </label>
        ))}
      </div>
      {!r.moqOk && <p className="form-msg err"><L es="La cantidad está por debajo del MOQ del proveedor." en="Quantity is below the supplier MOQ." /></p>}
      <div className="metrics">
        <Metric v={mxn(r.totalExIvaMxn)} es="Costo aterrizado (sin IVA)" en="Landed cost (ex VAT)" />
        <Metric v={mxn(r.unitExIvaMxn)} es="Por unidad (sin IVA)" en="Per unit (ex VAT)" />
        <Metric v={mxn(r.ivaMxn)} es="IVA importación (acreditable*)" en="Import VAT (creditable*)" />
        <Metric v={mxn(r.delayCostMxn)} es="Costo del retraso" en="Delay cost" />
      </div>
      <svg className="chart mt1" viewBox="0 0 600 40" role="img" aria-label="Breakdown">
        {(() => { let x = 0; return parts.map((p) => { const w = total > 0 ? (p.v / total) * 600 : 0; const el = <rect key={p.es} x={x} y={0} width={w} height={40} fill={p.c} />; x += w; return el; }); })()}
      </svg>
      <div className="legend">{parts.map((p) => <span key={p.es}><i style={{ background: p.c }} /><L es={p.es} en={p.en} /> {mxn(p.v)}</span>)}</div>
      <p className="mt1 mb0"><small><L es="Supuestos: base aduanal tipo CIF; seguro 0.4%; DTA 0.8%; IVA 16% sobre base + arancel + DTA (*acreditabilidad sujeta a situación fiscal); costo de capital 18% anual por días de retraso. Riesgo de retraso y documentos se revisan en Pay Mex Trade." en="Assumptions: CIF-style customs base; insurance 0.4%; DTA 0.8%; VAT 16% on base + duty + DTA (*creditability depends on tax status); 18% annual cost of capital per delay day. Delay risk and documents are reviewed in Pay Mex Trade." /></small></p>
    </div>
  );
}
