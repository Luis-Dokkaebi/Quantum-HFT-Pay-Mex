"use client";
import { useMemo, useState } from "react";
import { runResearch, RESEARCH_STEPS } from "@/lib/sim/research";
import { SimNotice, L, Metric, fmt } from "./SimNotice";

export function ResearchDemo() {
  const [trials, setTrials] = useState(50);
  const [leakage, setLeakage] = useState(false);
  const [seed, setSeed] = useState(3);
  const [approved, setApproved] = useState(false);
  const r = useMemo(() => runResearch({ trials, leakage, periods: 500, seed }), [trials, leakage, seed]);
  const reached = r.blockedAt ?? 9;
  const reset = () => setApproved(false);
  return (
    <div className="card">
      <SimNotice />
      <p className="mb0"><small><L es="Mercado sintético SIN ventaja real: cualquier Sharpe alto en muestra proviene de sesgo de selección o leakage. El pipeline debe detectarlo." en="Synthetic market with NO real edge: any high in-sample Sharpe comes from selection bias or leakage. The pipeline must catch it." /></small></p>
      <div className="controls">
        <label><L es={`Estrategias probadas (trials): ${trials}`} en={`Strategies tried (trials): ${trials}`} /><input type="range" min={1} max={500} value={trials} onChange={(e) => { setTrials(Number(e.target.value)); reset(); }} /></label>
        <label><L es={`Semilla: ${seed}`} en={`Seed: ${seed}`} /><input type="range" min={1} max={50} value={seed} onChange={(e) => { setSeed(Number(e.target.value)); reset(); }} /></label>
        <label className="check" style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}><input type="checkbox" checked={leakage} onChange={(e) => { setLeakage(e.target.checked); reset(); }} /><L es="Introducir leakage (la señal ve el futuro)" en="Inject leakage (signal sees the future)" /></label>
      </div>
      <ol className="steps">
        {RESEARCH_STEPS.map((s, i) => {
          const cls = r.blockedAt === i ? "fail" : i < reached || (i === 9 && approved) ? "done" : i === 9 && r.blockedAt === null ? "active" : "";
          return <li key={s.es} className={cls}><L es={s.es} en={s.en} /></li>;
        })}
      </ol>
      <div className="metrics">
        <Metric v={fmt(r.isSharpe)} es={`Sharpe en muestra (mejor de ${trials})`} en={`In-sample Sharpe (best of ${trials})`} />
        <Metric v={fmt(r.oosSharpe)} es="Sharpe fuera de muestra" en="Out-of-sample Sharpe" />
        <Metric v={fmt(r.nullMax)} es="Máximo esperado por azar" en="Expected max by chance" />
        <Metric v={fmt(r.lagSharpe)} es="Sharpe con señal retrasada 1 periodo" en="Sharpe with 1-period lagged signal" />
      </div>
      <ul className="checks mt1">
        <li><strong>{r.checks.leakageSuspected ? "⚠" : "✓"}</strong> <L es="Prueba de leakage: retrasar la señal un periodo no debe destruir el desempeño." en="Leakage test: lagging the signal one period should not destroy performance." /></li>
        <li><strong>{r.checks.selectionBias ? "⚠" : "✓"}</strong> <L es="Sesgo de selección: el Sharpe debe superar con margen el máximo esperado por azar dado el número de pruebas." en="Selection bias: Sharpe must clearly exceed the max expected by chance given the number of trials." /></li>
        <li><strong>{r.checks.oosCollapse ? "⚠" : "✓"}</strong> <L es="Estabilidad: el Sharpe fuera de muestra no debe colapsar a menos de la mitad." en="Stability: out-of-sample Sharpe must not collapse below half." /></li>
      </ul>
      {r.blockedAt !== null ? (
        <p className="form-msg err" aria-live="polite"><L es={`Bloqueado en “${RESEARCH_STEPS[r.blockedAt].es}”. Se abre incidente con evidencia; no llega a aprobación.`} en={`Blocked at “${RESEARCH_STEPS[r.blockedAt].en}”. Incident opened with evidence; it does not reach approval.`} /></p>
      ) : (
        <div className="btn-row" style={{ marginTop: 0 }}>
          <button className="btn btn-primary" disabled={approved} onClick={() => setApproved(true)}><L es="Aprobación humana (simulada)" en="Human approval (simulated)" /></button>
          {approved && <span className="form-msg ok"><L es="Aprobado para paper trading con versión registrada. Producción requiere despliegue gradual y rollback." en="Approved for paper trading with a recorded version. Production requires gradual rollout and rollback." /></span>}
        </div>
      )}
    </div>
  );
}
