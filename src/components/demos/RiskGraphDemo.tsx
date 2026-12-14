"use client";
import { useMemo, useState } from "react";
import { NODES, EDGES, exposures, type NodeKind } from "@/lib/sim/riskGraph";
import { SimNotice, L, fmt } from "./SimNotice";

const COLORS: Record<NodeKind, string> = { portfolio: "#0b1b33", asset: "#4fa3e0", venue: "#6a3fb0", custodian: "#b7791f", bank: "#b4373a", currency: "#1f8a5b" };
const KIND: Record<NodeKind, { es: string; en: string }> = {
  portfolio: { es: "Cartera", en: "Portfolio" }, asset: { es: "Activo", en: "Asset" }, venue: { es: "Venue", en: "Venue" },
  custodian: { es: "Custodio", en: "Custodian" }, bank: { es: "Banco/contraparte", en: "Bank/counterparty" }, currency: { es: "Moneda", en: "Currency" },
};

export function RiskGraphDemo() {
  const [sel, setSel] = useState("B1");
  const ex = useMemo(() => exposures(), []);
  const pos = new Map(NODES.map((n) => [n.id, n]));
  const node = pos.get(sel)!;
  const e = ex.get(sel)!;
  const incoming = EDGES.filter((x) => x.to === sel);
  return (
    <div className="card">
      <SimNotice />
      <div className="legend">{(Object.keys(COLORS) as NodeKind[]).map((k) => <span key={k}><i style={{ background: COLORS[k] }} /><L es={KIND[k].es} en={KIND[k].en} /></span>)}</div>
      <svg className="chart" viewBox="0 0 800 400" role="group" aria-label="Risk graph">
        <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#9aa6b8" /></marker></defs>
        {EDGES.map((x) => {
          const a = pos.get(x.from)!; const b = pos.get(x.to)!;
          const hot = x.to === sel || x.from === sel;
          return <g key={x.from + x.to}><line x1={a.x + 14} y1={a.y} x2={b.x - 16} y2={b.y} stroke={hot ? "#e8c547" : "#c5cfdc"} strokeWidth={hot ? 3 : 1.5} markerEnd="url(#arr)" />
            <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 4} fontSize="10" fill="#5b6270" textAnchor="middle">{x.from === "P" ? `${x.weight}m` : `${Math.round(x.weight * 100)}%`}</text></g>;
        })}
        {NODES.map((n) => (
          <g key={n.id} role="button" tabIndex={0} aria-pressed={sel === n.id} aria-label={n.label} style={{ cursor: "pointer" }}
            onClick={() => setSel(n.id)} onKeyDown={(ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); setSel(n.id); } }}>
            <circle cx={n.x} cy={n.y} r={sel === n.id ? 16 : 13} fill={COLORS[n.kind]} stroke="#fff" strokeWidth={3} />
            <text x={n.x} y={n.y + 30} fontSize="11" textAnchor="middle" fill="#0b1b33" fontWeight={sel === n.id ? 700 : 500}>{n.label}</text>
          </g>
        ))}
      </svg>
      <div className="split-2" aria-live="polite">
        <div>
          <h4 className="mb0">{node.label}</h4>
          <p className="muted"><L es={KIND[node.kind].es} en={KIND[node.kind].en} /></p>
          <dl className="kv">
            <dt><L es="Exposición directa" en="Direct exposure" /></dt><dd>{fmt(e.direct)} USD m</dd>
            <dt><L es="Exposición indirecta" en="Indirect exposure" /></dt><dd>{fmt(e.indirect)} USD m</dd>
          </dl>
        </div>
        <div>
          <h4><L es="Evidencia (aristas entrantes)" en="Evidence (incoming edges)" /></h4>
          {incoming.length === 0 ? <p className="muted">—</p> : (
            <ul className="clean grid" style={{ gap: "0.3rem" }}>{incoming.map((x) => <li key={x.from}><small><strong>{pos.get(x.from)!.label}</strong> → {x.evidence} · {x.date}</small></li>)}</ul>
          )}
        </div>
      </div>
      <small><L es="Entidades ficticias. Exposición indirecta = suma sobre caminos del producto de montos y fracciones de traspaso. Cada arista conserva evidencia y fecha." en="Fictitious entities. Indirect exposure = sum over paths of amounts × pass-through fractions. Every edge keeps evidence and date." /></small>
    </div>
  );
}
