"use client";
import { useMemo, useState } from "react";
import { fxScenarios, FX_DEFAULTS, type FxInput } from "@/lib/sim/fx";
import { SimNotice, L, Metric, mxn, fmt } from "./SimNotice";

const NAMES = {
  none: { es: "Sin cobertura", en: "Unhedged" },
  forward: { es: "Forward 100% (conceptual)", en: "100% forward (conceptual)" },
  half: { es: "Forward 50% (conceptual)", en: "50% forward (conceptual)" },
  cap: { es: "Opción call USD (techo, conceptual)", en: "USD call option (cap, conceptual)" },
} as const;

export function FxDemo() {
  const [i, setI] = useState<FxInput>(FX_DEFAULTS);
  const r = useMemo(() => fxScenarios(i), [i]);
  const maxV = Math.max(...r.alternatives.map((a) => a.es95));
  const minV = Math.min(...r.alternatives.map((a) => a.p50)) * 0.97;
  const xs = (v: number) => 10 + ((v - minV) / (maxV - minV || 1)) * 560;
  const set = (k: keyof FxInput) => (e: React.ChangeEvent<HTMLInputElement>) => setI({ ...i, [k]: Number(e.target.value) });
  return (
    <div className="card">
      <SimNotice />
      <div className="controls">
        <label><L es={`Factura: ${i.amountUsd.toLocaleString()} USD`} en={`Invoice: ${i.amountUsd.toLocaleString()} USD`} /><input type="range" min={10000} max={2000000} step={10000} value={i.amountUsd} onChange={set("amountUsd")} /></label>
        <label><L es={`Vencimiento: ${i.days} días`} en={`Maturity: ${i.days} days`} /><input type="range" min={7} max={360} value={i.days} onChange={set("days")} /></label>
        <label><L es={`Spot USD/MXN: ${fmt(i.spot, 2)}`} en={`USD/MXN spot: ${fmt(i.spot, 2)}`} /><input type="range" min={15} max={25} step={0.05} value={i.spot} onChange={set("spot")} /></label>
        <label><L es={`Volatilidad anual: ${i.volPct}%`} en={`Annual vol: ${i.volPct}%`} /><input type="range" min={4} max={40} value={i.volPct} onChange={set("volPct")} /></label>
      </div>
      <div className="metrics">
        <Metric v={mxn(r.spotCostMxn)} es="Costo a spot hoy" en="Cost at today's spot" />
        <Metric v={fmt(r.forward, 4)} es="Forward teórico" en="Theoretical forward" />
        <Metric v={fmt(r.premiumPerUsd, 4)} es="Prima call ATM-fwd (MXN/USD)" en="ATM-fwd call premium (MXN/USD)" />
      </div>
      <h4 className="mt1"><L es="Escenarios USD/MXN al vencimiento" en="USD/MXN scenarios at maturity" /></h4>
      <div className="pill-list">{r.fan.map((f) => <span key={f.z} className="tag">z={f.z}: {fmt(f.rate, 3)} → {mxn(f.rate * i.amountUsd)}</span>)}</div>
      <h4 className="mt1"><L es="Costo en MXN por alternativa (mediana · p95 · ES95)" en="MXN cost by alternative (median · p95 · ES95)" /></h4>
      <svg className="chart" viewBox="0 0 580 170" role="img" aria-label="Alternatives">
        {r.alternatives.map((a, k) => (
          <g key={a.key} transform={`translate(0 ${10 + k * 40})`}>
            <line x1={xs(a.p50)} x2={xs(a.es95)} y1={12} y2={12} stroke="#c5cfdc" strokeWidth={8} />
            <circle cx={xs(a.p50)} cy={12} r={6} fill="#1b3863" />
            <circle cx={xs(a.p95)} cy={12} r={5} fill="#b7791f" />
            <circle cx={xs(a.es95)} cy={12} r={5} fill="#b4373a" />
            <text className="i-es" x={10} y={34} fontSize="11" fill="#2b2f36">{NAMES[a.key].es}</text><text className="i-en" x={10} y={34} fontSize="11" fill="#2b2f36">{NAMES[a.key].en}</text>
          </g>
        ))}
      </svg>
      <div className="table-wrap"><table>
        <thead><tr><th><L es="Alternativa" en="Alternative" /></th><th className="num"><L es="Mediana" en="Median" /></th><th className="num">p95</th><th className="num">ES95</th><th className="num"><L es="Costo inicial" en="Upfront" /></th></tr></thead>
        <tbody>{r.alternatives.map((a) => (
          <tr key={a.key}><td><L es={NAMES[a.key].es} en={NAMES[a.key].en} /></td><td className="num">{mxn(a.p50)}</td><td className="num">{mxn(a.p95)}</td><td className="num">{mxn(a.es95)}</td><td className="num">{mxn(a.upfront)}</td></tr>
        ))}</tbody>
      </table></div>
      <p className="mt1 mb0"><small><L es="Modelo: lognormal centrado en el forward (tasas MXN 9.5%, USD 4.25% ilustrativas), 4,000 trayectorias con semilla fija; prima Garman–Kohlhagen. Riesgo residual = dispersión restante. No incluye spreads bancarios, márgenes ni costos de crédito. Ninguna alternativa elimina todo el riesgo; ejecución solo vía entidad autorizada." en="Model: lognormal centered on the forward (illustrative MXN 9.5%, USD 4.25% rates), 4,000 seeded paths; Garman–Kohlhagen premium. Residual risk = remaining dispersion. Excludes bank spreads, margins and credit costs. No alternative removes all risk; execution only via an authorized entity." /></small></p>
    </div>
  );
}
