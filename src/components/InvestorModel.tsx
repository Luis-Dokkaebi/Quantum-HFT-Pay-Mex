"use client";
import { useState } from "react";
import { L } from "./demos/SimNotice";

const USES: { k: string; es: string; en: string }[] = [
  { k: "eng", es: "Ingeniería y producto", en: "Engineering and product" }, { k: "cloud", es: "Infraestructura cloud y datos", en: "Cloud and data infrastructure" },
  { k: "sec", es: "Seguridad", en: "Security" }, { k: "integ", es: "Integraciones", en: "Integrations" }, { k: "quant", es: "Investigación cuantitativa", en: "Quantitative research" },
  { k: "legal", es: "Legal y cumplimiento", en: "Legal and compliance" }, { k: "sales", es: "Pilotos y ventas", en: "Pilots and sales" },
  { k: "wc", es: "Capital operativo comercial (separado)", en: "Commercial working capital (segregated)" },
];
const SCEN = [
  { k: "A", es: "A. Validación", en: "A. Validation", m: { es: "Pilotos Quant Research OS y FX Shield/Dynamic con métricas auditables.", en: "Quant Research OS and FX Shield/Dynamic pilots with auditable metrics." } },
  { k: "B", es: "B. Crecimiento", en: "B. Growth", m: { es: "Primeros contratos pagados, Execution Lab en paper trading, data room completo.", en: "First paid contracts, Execution Lab in paper trading, complete data room." } },
  { k: "C", es: "C. Expansión", en: "C. Expansion", m: { es: "Verticales con tracción, posibles spin-offs, socios autorizados para servicios regulados.", en: "Verticals with traction, possible spin-offs, authorized partners for regulated services." } },
] as const;

type Budget = Record<string, Record<string, number>>;
const num = (v: string) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? n : 0; };
const money = (n: number) => n.toLocaleString("es-MX", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function InvestorModel() {
  const [b, setB] = useState<Budget>({ A: {}, B: {}, C: {} });
  const [months, setMonths] = useState<Record<string, number>>({ A: 0, B: 0, C: 0 });
  const [pre, setPre] = useState(0);
  const [raise, setRaise] = useState(0);
  const [ue, setUe] = useState({ arpa: 0, margin: 0, churn: 0, cac: 0 });

  const total = (s: string) => USES.reduce((a, u) => a + (b[s][u.k] ?? 0), 0);
  const dilution = pre > 0 && raise > 0 ? raise / (pre + raise) : NaN;
  const ltv = ue.arpa > 0 && ue.churn > 0 ? (ue.arpa * (ue.margin / 100)) / (ue.churn / 100) : NaN;
  const payback = ue.cac > 0 && ue.arpa > 0 && ue.margin > 0 ? ue.cac / (ue.arpa * (ue.margin / 100)) : NaN;

  return (
    <div className="grid" style={{ gap: "1.5rem" }}>
      <p className="notice"><L es="Modelo editable sin valores precargados: no se fija monto ni valuación sin presupuesto real y cap table. Los datos ingresados se quedan en tu navegador y no se envían." en="Editable model with no preloaded values: no amount or valuation is set without a real budget and cap table. Entered data stays in your browser and is not sent." /></p>
      <div className="table-wrap">
        <table>
          <thead><tr><th><L es="Uso de capital (USD)" en="Use of capital (USD)" /></th>{SCEN.map((s) => <th key={s.k}><L es={s.es} en={s.en} /></th>)}</tr></thead>
          <tbody>
            {USES.map((u) => (
              <tr key={u.k}><td><L es={u.es} en={u.en} /></td>
                {SCEN.map((s) => <td key={s.k}><input aria-label={`${u.es} ${s.k}`} type="number" min={0} step={1000} inputMode="numeric" value={b[s.k][u.k] ?? ""} placeholder="0"
                  onChange={(e) => setB({ ...b, [s.k]: { ...b[s.k], [u.k]: num(e.target.value) } })} style={{ width: "100%", minWidth: 110, padding: "0.4rem", border: "1px solid #c5cfdc", borderRadius: 6, font: "inherit" }} /></td>)}
              </tr>
            ))}
            <tr><th>Total</th>{SCEN.map((s) => <th key={s.k} className="num">{money(total(s.k))}</th>)}</tr>
            <tr><td><L es="Meses de runway objetivo" en="Target runway months" /></td>{SCEN.map((s) => <td key={s.k}><input aria-label={`runway ${s.k}`} type="number" min={0} value={months[s.k] || ""} placeholder="0" onChange={(e) => setMonths({ ...months, [s.k]: num(e.target.value) })} style={{ width: "100%", padding: "0.4rem", border: "1px solid #c5cfdc", borderRadius: 6, font: "inherit" }} /></td>)}</tr>
            <tr><td><L es="Burn mensual implícito" en="Implied monthly burn" /></td>{SCEN.map((s) => <td key={s.k} className="num">{months[s.k] > 0 ? money(total(s.k) / months[s.k]) : "—"}</td>)}</tr>
            <tr><td><L es="Hitos que desbloquea" en="Milestones unlocked" /></td>{SCEN.map((s) => <td key={s.k}><small><L es={s.m.es} en={s.m.en} /></small></td>)}</tr>
          </tbody>
        </table>
      </div>
      <div className="grid g2">
        <div className="card">
          <h3><L es="Dilución (si existe cap table)" en="Dilution (if a cap table exists)" /></h3>
          <div className="controls">
            <label><L es="Pre-money (USD)" en="Pre-money (USD)" /><input type="number" min={0} value={pre || ""} placeholder="—" onChange={(e) => setPre(num(e.target.value))} /></label>
            <label><L es="Monto a levantar (USD)" en="Raise (USD)" /><input type="number" min={0} value={raise || ""} placeholder="—" onChange={(e) => setRaise(num(e.target.value))} /></label>
          </div>
          <p className="mb0"><L es="Dilución de la ronda: " en="Round dilution: " /><strong>{Number.isFinite(dilution) ? `${(dilution * 100).toFixed(1)}%` : "—"}</strong></p>
        </div>
        <div className="card">
          <h3><L es="Unit economics con supuestos" en="Unit economics with assumptions" /></h3>
          <div className="controls">
            <label>ARPA <L es="mensual (USD)" en="monthly (USD)" /><input type="number" min={0} value={ue.arpa || ""} placeholder="—" onChange={(e) => setUe({ ...ue, arpa: num(e.target.value) })} /></label>
            <label><L es="Margen bruto (%)" en="Gross margin (%)" /><input type="number" min={0} max={100} value={ue.margin || ""} placeholder="—" onChange={(e) => setUe({ ...ue, margin: Math.min(100, num(e.target.value)) })} /></label>
            <label><L es="Churn mensual (%)" en="Monthly churn (%)" /><input type="number" min={0} max={100} value={ue.churn || ""} placeholder="—" onChange={(e) => setUe({ ...ue, churn: Math.min(100, num(e.target.value)) })} /></label>
            <label>CAC (USD)<input type="number" min={0} value={ue.cac || ""} placeholder="—" onChange={(e) => setUe({ ...ue, cac: num(e.target.value) })} /></label>
          </div>
          <p className="mb0">LTV: <strong>{Number.isFinite(ltv) ? money(ltv) : "—"}</strong> · Payback CAC: <strong>{Number.isFinite(payback) ? `${payback.toFixed(1)} m` : "—"}</strong></p>
          <small><L es="LTV = ARPA × margen / churn. Fórmula simplificada; validar con cohortes reales." en="LTV = ARPA × margin / churn. Simplified formula; validate with real cohorts." /></small>
        </div>
      </div>
    </div>
  );
}
