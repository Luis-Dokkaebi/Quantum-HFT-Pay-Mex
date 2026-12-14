"use client";
import { useState } from "react";
import { AGENTS, AGENT_LAYERS, AGENT_ARCHITECTURE_TARGET, type AgentLayer } from "@/content/agents";

const LAYER_ORDER: AgentLayer[] = ["data", "context", "market", "risk", "governance"];
const W = 900; const H = 420;

export function AgentGraph() {
  const [sel, setSel] = useState<string>("Supervisor");
  const [target, setTarget] = useState<number>(AGENT_ARCHITECTURE_TARGET);
  const pos = new Map<string, { x: number; y: number }>();
  LAYER_ORDER.forEach((layer, li) => {
    const items = AGENTS.filter((a) => a.layer === layer);
    items.forEach((a, i) => pos.set(a.name, { x: 90 + li * 180, y: 40 + ((i + 0.5) * (H - 80)) / items.length }));
  });
  const hub = pos.get("Supervisor")!;
  const selected = AGENTS.find((a) => a.name === sel)!;
  const safeTarget = Number.isFinite(target) && target > 0 ? Math.min(Math.round(target), 100000) : 0;

  return (
    <div className="card">
      <div className="legend" aria-hidden="true">
        {LAYER_ORDER.map((l) => <span key={l}><i style={{ background: AGENT_LAYERS[l].color }} /><span className="i-es">{AGENT_LAYERS[l].es}</span><span className="i-en">{AGENT_LAYERS[l].en}</span></span>)}
      </div>
      <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Agent network">
        {AGENTS.filter((a) => a.name !== "Supervisor").map((a) => {
          const p = pos.get(a.name)!;
          return <line key={a.name} x1={p.x} y1={p.y} x2={hub.x} y2={hub.y} stroke={sel === a.name ? "#e8c547" : "#dde3ec"} strokeWidth={sel === a.name ? 2.5 : 1} />;
        })}
        {AGENTS.map((a) => {
          const p = pos.get(a.name)!;
          const active = a.name === sel;
          return (
            <g key={a.name} role="button" tabIndex={0} aria-pressed={active} aria-label={a.name}
              onClick={() => setSel(a.name)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(a.name); } }}
              style={{ cursor: "pointer" }}>
              <circle cx={p.x} cy={p.y} r={active ? 11 : 8} fill={AGENT_LAYERS[a.layer].color} stroke={active ? "#0b1b33" : "#fff"} strokeWidth={2} />
              <text x={p.x} y={p.y - 15} textAnchor="middle" fontSize="12" fill="#0b1b33" fontWeight={active ? 700 : 500}>{a.name}</text>
            </g>
          );
        })}
      </svg>
      <div className="split-2" aria-live="polite">
        <div>
          <h3 className="mb0">{selected.name} Agent</h3>
          <p className="muted"><span className="i-es">{selected.es}</span><span className="i-en">{selected.en}</span></p>
          <small><span className="i-es">Permisos acotados; no puede saltarse el Risk Engine ni el Execution Gateway.</span><span className="i-en">Scoped permissions; cannot bypass the Risk Engine or the Execution Gateway.</span></small>
        </div>
        <div className="controls" style={{ margin: 0 }}>
          <label>
            <span className="i-es">Objetivo arquitectónico (editable, VISIÓN)</span><span className="i-en">Architectural target (editable, VISION)</span>
            <input type="number" min={1} max={100000} value={target} onChange={(e) => setTarget(Number(e.target.value))} />
          </label>
          <small>
            {LAYER_ORDER.map((l) => {
              const share = AGENTS.filter((a) => a.layer === l).length / AGENTS.length;
              return <span key={l} className="tag">{AGENT_LAYERS[l].es}: ~{Math.round(safeTarget * share).toLocaleString("es-MX")}</span>;
            })}
          </small>
        </div>
      </div>
    </div>
  );
}
