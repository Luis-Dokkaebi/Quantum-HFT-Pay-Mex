"use client";
import { useEffect, useMemo, useState } from "react";
import { VENTURES, GROUPS, CRITERIA, NEUTRAL_SCORE, type VentureGroup } from "@/content/ventures";
import { STATUS, type StatusKey } from "@/content/status";
import { L } from "./demos/SimNotice";

type Scores = Record<number, Record<string, number>>;
const STORAGE = "vs-scores-v1";
const FIELDS: [keyof (typeof VENTURES)[number], string, string][] = [
  ["problem", "Problema", "Problem"], ["hypothesis", "Hipótesis", "Hypothesis"], ["product", "Producto", "Product"], ["customer", "Cliente", "Customer"],
  ["data", "Datos", "Data"], ["agents", "Agentes", "Agents"], ["method", "Método cuantitativo", "Quant method"], ["revenue", "Modelo de ingresos", "Revenue model"],
  ["kpi", "KPI", "KPI"], ["risks", "Riesgos", "Risks"], ["mvp", "MVP", "MVP"], ["regulatory", "Dependencias regulatorias", "Regulatory dependencies"],
];

const total = (s: Record<string, number> | undefined) =>
  CRITERIA.reduce((a, c) => { const v = s?.[c.key] ?? NEUTRAL_SCORE; return a + (c.inverse ? 6 - v : v); }, 0);

export function PortfolioExplorer() {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<VentureGroup | "all">("all");
  const [status, setStatus] = useState<StatusKey | "all">("all");
  const [sortBy, setSortBy] = useState<"id" | "score">("id");
  const [compare, setCompare] = useState<number[]>([]);
  const [scores, setScores] = useState<Scores>({});
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    try { const raw = localStorage.getItem(STORAGE); if (raw) setScores(JSON.parse(raw) as Scores); } catch { /* ignore corrupt storage */ }
  }, []);
  const save = (next: Scores) => { setScores(next); try { localStorage.setItem(STORAGE, JSON.stringify(next)); } catch { /* storage unavailable */ } };
  const setScore = (id: number, key: string, v: number) => save({ ...scores, [id]: { ...(scores[id] ?? {}), [key]: v } });

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return VENTURES.filter((v) => (group === "all" || v.group === group) && (status === "all" || v.status === status) &&
      (!needle || `${v.name.es} ${v.name.en} ${v.thesis.es} ${v.product} ${v.method}`.toLowerCase().includes(needle)))
      .sort((a, b) => (sortBy === "id" ? a.id - b.id : total(scores[b.id]) - total(scores[a.id])));
  }, [q, group, status, sortBy, scores]);

  const toggleCompare = (id: number) => setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 3 ? [...c.slice(1), id] : [...c, id]));
  const exportCsv = () => {
    const header = ["id", "name", "status", ...CRITERIA.map((c) => c.key), "total"].join(",");
    const rows = VENTURES.map((v) => [v.id, `"${v.name.es}"`, v.status, ...CRITERIA.map((c) => scores[v.id]?.[c.key] ?? NEUTRAL_SCORE), total(scores[v.id])].join(","));
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "venture-scores.csv"; a.click(); URL.revokeObjectURL(a.href);
  };
  const compared = VENTURES.filter((v) => compare.includes(v.id));

  return (
    <div>
      <div className="controls">
        <label><L es="Buscar" en="Search" /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="FX, grafo, Monte Carlo…" style={{ font: "inherit", padding: "0.5rem", borderRadius: 8, border: "1px solid #c5cfdc", minHeight: 40 }} /></label>
        <label><L es="Grupo" en="Group" /><select value={group} onChange={(e) => setGroup(e.target.value as VentureGroup | "all")}><option value="all">Todos / All</option>{(Object.keys(GROUPS) as VentureGroup[]).map((g) => <option key={g} value={g}>{GROUPS[g].es}</option>)}</select></label>
        <label><L es="Estado" en="Status" /><select value={status} onChange={(e) => setStatus(e.target.value as StatusKey | "all")}><option value="all">Todos / All</option>{(Object.keys(STATUS) as StatusKey[]).map((s) => <option key={s} value={s}>{STATUS[s].es}</option>)}</select></label>
        <label><L es="Orden" en="Sort" /><select value={sortBy} onChange={(e) => setSortBy(e.target.value as "id" | "score")}><option value="id">#</option><option value="score">Puntaje / Score</option></select></label>
      </div>
      <p className="notice"><L es={`Puntajes iniciales neutros (${NEUTRAL_SCORE}) porque no hay datos de validación. Edítalos en cada ficha; se guardan solo en tu navegador y puedes exportarlos a CSV.`} en={`Scores start neutral (${NEUTRAL_SCORE}) because there is no validation data. Edit them per card; they are stored only in your browser and can be exported to CSV.`} /> <button className="btn btn-outline" style={{ minHeight: 32, padding: "0.3rem 0.7rem", marginLeft: "0.4rem" }} onClick={exportCsv}>CSV</button></p>

      {compared.length > 0 && (
        <div className="card" style={{ marginBottom: "1rem" }}>
          <div className="card-top"><h3 className="mb0"><L es={`Comparar (${compared.length}/3)`} en={`Compare (${compared.length}/3)`} /></h3><button className="btn btn-outline" style={{ minHeight: 32 }} onClick={() => setCompare([])}><L es="Limpiar" en="Clear" /></button></div>
          <div className="table-wrap"><table>
            <thead><tr><th></th>{compared.map((v) => <th key={v.id}>#{v.id} {v.name.es}</th>)}</tr></thead>
            <tbody>
              <tr><th><L es="Puntaje" en="Score" /></th>{compared.map((v) => <td key={v.id}><strong>{total(scores[v.id])}</strong> / 60</td>)}</tr>
              {FIELDS.map(([k, es, en]) => <tr key={k}><th><L es={es} en={en} /></th>{compared.map((v) => <td key={v.id}>{String(v[k])}</td>)}</tr>)}
            </tbody>
          </table></div>
        </div>
      )}

      <p className="muted"><L es={`${list.length} de ${VENTURES.length} oportunidades`} en={`${list.length} of ${VENTURES.length} opportunities`} /></p>
      <div className="grid g2">
        {list.map((v) => (
          <article key={v.id} className="card">
            <div className="card-top">
              <span className="tag">#{v.id}{v.priority ? ` · prioridad ${v.priority}` : ""}</span>
              <span className={`badge ${STATUS[v.status].cls}`}><L es={STATUS[v.status].es} en={STATUS[v.status].en} /></span>
            </div>
            <h3><L es={v.name.es} en={v.name.en} /></h3>
            <p className="muted"><L es={v.thesis.es} en={v.thesis.en} /></p>
            <div className="btn-row" style={{ marginTop: "0.5rem" }}>
              <button className="btn btn-outline" style={{ minHeight: 36 }} aria-expanded={open === v.id} onClick={() => setOpen(open === v.id ? null : v.id)}><L es="Ficha" en="Details" /></button>
              <label className="btn btn-outline" style={{ minHeight: 36, gap: "0.4rem" }}><input type="checkbox" checked={compare.includes(v.id)} onChange={() => toggleCompare(v.id)} /><L es="Comparar" en="Compare" /></label>
              <span className="tag" style={{ alignSelf: "center" }}><L es="Puntaje" en="Score" /> {total(scores[v.id])}/60</span>
            </div>
            {open === v.id && (
              <div className="mt1">
                <dl className="kv">{FIELDS.map(([k, es, en]) => <div key={k} style={{ display: "contents" }}><dt><L es={es} en={en} /></dt><dd>{String(v[k])}</dd></div>)}</dl>
                <h4 className="mt1"><L es="Matriz 1–5" en="1–5 matrix" /></h4>
                <div className="controls" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
                  {CRITERIA.map((c) => {
                    const val = scores[v.id]?.[c.key] ?? NEUTRAL_SCORE;
                    return <label key={c.key}><L es={`${c.es}: ${val}`} en={`${c.en}: ${val}`} /><input type="range" min={1} max={5} value={val} onChange={(e) => setScore(v.id, c.key, Number(e.target.value))} /></label>;
                  })}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
