"use client";
import { useEffect, useMemo, useState } from "react";
import { SCENARIOS, generateReplay, executeParent, latencyStats, feedStats, spreadBps, imbalance, microprice, depthTop, type ScenarioKey } from "@/lib/sim/orderbook";
import { SimNotice, L, Metric, fmt } from "./SimNotice";

const STEPS = 400;
const W = 640; const H = 220;

export function OrderBookDemo() {
  const [sc, setSc] = useState<ScenarioKey>("normal");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [parent, setParent] = useState(4000);
  const [slices, setSlices] = useState(20);
  const [mode, setMode] = useState<"aggressive" | "passive">("passive");
  const [maxOrder, setMaxOrder] = useState(1500);
  const [collar, setCollar] = useState(50);
  const [kill, setKill] = useState(false);

  const replay = useMemo(() => generateReplay(sc, STEPS, 42), [sc]);
  const lim = { maxOrderQty: maxOrder, collarBps: collar, maxLatencyUs: 2000, killSwitch: kill };
  const exec = useMemo(() => executeParent(replay, parent, slices, mode, lim), [replay, parent, slices, mode, maxOrder, collar, kill]); // eslint-disable-line react-hooks/exhaustive-deps
  const lat = useMemo(() => latencyStats(replay), [replay]);
  const feed = useMemo(() => feedStats(replay), [replay]);
  const snap = replay[step];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % STEPS), 60);
    return () => window.clearInterval(id);
  }, [playing]);

  const mids = replay.map((s) => s.mid);
  const lo = Math.min(...mids); const hi = Math.max(...mids); const pad = (hi - lo) * 0.1 + 0.01;
  const yv = (v: number) => H - 20 - ((v - (lo - pad)) / (hi - lo + 2 * pad)) * (H - 40);
  const xv = (i: number) => 30 + (i / (STEPS - 1)) * (W - 40);
  const midPath = replay.map((s, i) => `${i ? "L" : "M"}${xv(i).toFixed(1)},${yv(s.mid).toFixed(1)}`).join("");
  const microPath = replay.map((s, i) => `${i ? "L" : "M"}${xv(i).toFixed(1)},${yv(microprice(s)).toFixed(1)}`).join("");
  const maxSize = Math.max(...snap.bids.map((l) => l.size), ...snap.asks.map((l) => l.size));
  const rej = Object.entries(exec.rejections);

  return (
    <div className="card">
      <SimNotice />
      <div className="seg" role="group" aria-label="Scenario">
        {(Object.keys(SCENARIOS) as ScenarioKey[]).map((k) => (
          <button key={k} aria-pressed={sc === k} onClick={() => { setSc(k); setStep(0); }}><L es={SCENARIOS[k].es} en={SCENARIOS[k].en} /></button>
        ))}
      </div>
      <div className="controls">
        <label><L es={`Paso de replay: ${step + 1}/${STEPS} (seq ${snap.seq})`} en={`Replay step: ${step + 1}/${STEPS} (seq ${snap.seq})`} />
          <input type="range" min={0} max={STEPS - 1} value={step} onChange={(e) => setStep(Number(e.target.value))} /></label>
        <label><L es={`Orden padre (compra): ${parent.toLocaleString()} u`} en={`Parent order (buy): ${parent.toLocaleString()} u`} />
          <input type="range" min={500} max={20000} step={500} value={parent} onChange={(e) => setParent(Number(e.target.value))} /></label>
        <label><L es={`Órdenes hijas: ${slices}`} en={`Child orders: ${slices}`} />
          <input type="range" min={1} max={80} value={slices} onChange={(e) => setSlices(Number(e.target.value))} /></label>
        <label><L es="Algoritmo" en="Algorithm" />
          <select value={mode} onChange={(e) => setMode(e.target.value as "aggressive" | "passive")}>
            <option value="passive">TWAP pasivo + barrido</option><option value="aggressive">TWAP agresivo</option>
          </select></label>
        <label><L es={`Límite tamaño orden: ${maxOrder}`} en={`Max order size: ${maxOrder}`} />
          <input type="range" min={100} max={5000} step={100} value={maxOrder} onChange={(e) => setMaxOrder(Number(e.target.value))} /></label>
        <label><L es={`Price collar: ${collar} bps`} en={`Price collar: ${collar} bps`} />
          <input type="range" min={1} max={200} value={collar} onChange={(e) => setCollar(Number(e.target.value))} /></label>
      </div>
      <div className="btn-row" style={{ marginTop: 0, marginBottom: "1rem" }}>
        <button className="btn btn-outline" onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>{playing ? "❚❚ Pausa" : "▶ Replay"}</button>
        <label className="btn btn-outline" style={{ gap: "0.5rem" }}><input type="checkbox" checked={kill} onChange={(e) => setKill(e.target.checked)} /> Kill switch</label>
      </div>

      <div className="split-2">
        <figure style={{ margin: 0 }}>
          <figcaption><strong><L es="Profundidad del libro (paso actual)" en="Book depth (current step)" /></strong></figcaption>
          <svg className="chart" viewBox="0 0 320 250" role="img" aria-label="Depth chart">
            {snap.asks.slice().reverse().map((l, i) => (
              <g key={"a" + i}><rect x={110} y={8 + i * 11.5} width={(l.size / maxSize) * 200} height={10} fill="#b4373a" opacity={0.75} />
                <text x={104} y={16.5 + i * 11.5} fontSize="9" textAnchor="end" fill="#2b2f36">{l.price.toFixed(2)}</text></g>
            ))}
            {snap.bids.map((l, i) => (
              <g key={"b" + i}><rect x={110} y={128 + i * 11.5} width={(l.size / maxSize) * 200} height={10} fill="#1f8a5b" opacity={0.75} />
                <text x={104} y={136.5 + i * 11.5} fontSize="9" textAnchor="end" fill="#2b2f36">{l.price.toFixed(2)}</text></g>
            ))}
            <line x1={0} x2={320} y1={123} y2={123} stroke="#e8c547" strokeDasharray="3 3" />
            {snap.dropped && <text x={160} y={124} textAnchor="middle" fontSize="12" fill="#b4373a" fontWeight={700}>GAP / STALE</text>}
          </svg>
        </figure>
        <figure style={{ margin: 0 }}>
          <figcaption><strong><L es="Mid vs microprice (replay completo)" en="Mid vs microprice (full replay)" /></strong></figcaption>
          <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Mid and microprice">
            <path d={midPath} fill="none" stroke="#1b3863" strokeWidth={1.5} />
            <path d={microPath} fill="none" stroke="#4fa3e0" strokeWidth={1} opacity={0.8} />
            {replay.map((s, i) => s.dropped ? <line key={i} x1={xv(i)} x2={xv(i)} y1={10} y2={H - 20} stroke="#b4373a" opacity={0.35} /> : null)}
            <line x1={xv(step)} x2={xv(step)} y1={10} y2={H - 20} stroke="#e8c547" strokeWidth={2} />
            <text x={30} y={H - 4} fontSize="11" fill="#5b6270">seq 1</text><text x={W - 10} y={H - 4} fontSize="11" textAnchor="end" fill="#5b6270">seq {STEPS}</text>
          </svg>
          <div className="legend"><span><i style={{ background: "#1b3863" }} />Mid</span><span><i style={{ background: "#4fa3e0" }} />Microprice</span><span><i style={{ background: "#b4373a" }} /><L es="Mensaje perdido" en="Dropped message" /></span></div>
        </figure>
      </div>

      <h4 className="mt1"><L es="Libro (paso actual)" en="Book (current step)" /></h4>
      <div className="metrics">
        <Metric v={fmt(spreadBps(snap), 2)} es="Spread (bps)" en="Spread (bps)" />
        <Metric v={depthTop(snap).toLocaleString()} es="Profundidad top-5" en="Top-5 depth" />
        <Metric v={fmt(imbalance(snap), 3)} es="Imbalance" en="Imbalance" />
        <Metric v={fmt(microprice(snap), 4)} es="Microprice" en="Microprice" />
      </div>
      <h4 className="mt1"><L es="Feed y latencia simulada (todo el replay)" en="Feed and simulated latency (full replay)" /></h4>
      <div className="metrics">
        <Metric v={`${fmt(lat.p50, 0)} µs`} es="p50" en="p50" />
        <Metric v={`${fmt(lat.p99, 0)} µs`} es="p99" en="p99" />
        <Metric v={`${fmt(lat.p999, 0)} µs`} es="p99.9" en="p99.9" />
        <Metric v={`${fmt(lat.jitter, 0)} µs`} es="Jitter (p99−p50)" en="Jitter (p99−p50)" />
        <Metric v={`${feed.gaps}`} es="Mensajes perdidos" en="Dropped messages" />
      </div>
      <h4 className="mt1"><L es="Ejecución simulada (paper trading)" en="Simulated execution (paper trading)" /></h4>
      <div className="metrics">
        <Metric v={`${exec.filled.toLocaleString()} / ${exec.parent.toLocaleString()}`} es="Ejecutado / padre" en="Filled / parent" />
        <Metric v={fmt(exec.slippageBps, 2)} es="Slippage vs mid llegada (bps)" en="Slippage vs arrival mid (bps)" />
        <Metric v={Number.isFinite(exec.fillRatio) ? `${fmt(exec.fillRatio * 100, 1)}%` : "—"} es="Fill ratio pasivo" en="Passive fill ratio" />
        <Metric v={rej.length ? rej.map(([k, v]) => `${k}:${v}`).join(" ") : "0"} es="Rechazos del Risk Gate" en="Risk Gate rejections" />
      </div>
      <p className="mt1 mb0"><small><L es="Supuestos: libro por snapshots con 10 niveles, tick 0.01, latencia lognormal con cola exponencial, probabilidad de fill pasivo función del imbalance. Sin comisiones ni rebates. Los valores son de simulación, no resultados reales." en="Assumptions: 10-level snapshot book, tick 0.01, lognormal latency with exponential tail, passive fill probability as a function of imbalance. No fees or rebates. Values are simulated, not real results." /></small></p>
    </div>
  );
}
