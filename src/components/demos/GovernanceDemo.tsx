"use client";
import { useMemo, useState } from "react";
import { reconcile, SKU_CASES, TOLERANCE } from "@/lib/sim/reconcile";
import { SimNotice, L } from "./SimNotice";

type CaseKey = keyof typeof SKU_CASES;
const ATTR = { weightKg: { es: "Peso", en: "Weight" }, dimsCm: { es: "Dimensiones", en: "Dimensions" }, unitsPerCase: { es: "Unidades por caja", en: "Units per case" } } as const;

export function GovernanceDemo() {
  const [k, setK] = useState<CaseKey>("units");
  const c = SKU_CASES[k];
  const r = useMemo(() => reconcile(c.obs), [c]);
  return (
    <div className="card">
      <SimNotice />
      <div className="seg" role="group" aria-label="Caso">
        {(Object.keys(SKU_CASES) as CaseKey[]).map((x) => <button key={x} aria-pressed={k === x} onClick={() => setK(x)}><L es={SKU_CASES[x].es} en={SKU_CASES[x].en} /></button>)}
      </div>
      <h4 className="mt1"><L es="Secciones locales: SKU MX-88217 en cada sistema" en="Local sections: SKU MX-88217 in each system" /></h4>
      <div className="table-wrap"><table>
        <thead><tr><th><L es="Sistema" en="System" /></th><th><L es="Peso (original)" en="Weight (raw)" /></th><th><L es="Dimensiones (original)" en="Dimensions (raw)" /></th><th><L es="u/caja" en="u/case" /></th><th><L es="Normalizado" en="Normalized" /></th><th><L es="Fuente · fecha" en="Source · date" /></th></tr></thead>
        <tbody>{c.obs.map((o, i) => (
          <tr key={o.system}><td><strong>{o.system}</strong></td><td>{o.weight} {o.weightUnit}</td><td>{o.dims.join("×")} {o.dimUnit}</td><td>{o.unitsPerCase}</td>
            <td className="mono">{r.normalized[i].weightKg.toFixed(3)} kg · {r.normalized[i].dimsCm.map((d) => d.toFixed(1)).join("×")} cm</td><td><small>{o.source} · {o.updated}</small></td></tr>
        ))}</tbody>
      </table></div>
      <h4 className="mt1"><L es="Pegado local→global" en="Local→global gluing" /></h4>
      <div className="grid g3">
        {r.verdicts.map((v) => (
          <div key={v.attr} className="card" style={{ borderColor: v.kind === "obstruction" ? "#b4373a" : v.kind === "proposed" ? "#b7791f" : "#1f8a5b" }}>
            <h4 className="mb0"><L es={ATTR[v.attr].es} en={ATTR[v.attr].en} /></h4>
            {v.kind === "glued" && <p className="mb0"><L es={`Consistente: ${v.value}. Soporte: ${v.support.join(", ")}.`} en={`Consistent: ${v.value}. Support: ${v.support.join(", ")}.`} /></p>}
            {v.kind === "proposed" && <p className="mb0"><L es={`Propuesta: ${v.value} (soporte ${v.support.join(", ")}). Sección incompatible: ${v.dissent.join(", ")}. Requiere confirmación.`} en={`Proposed: ${v.value} (support ${v.support.join(", ")}). Incompatible section: ${v.dissent.join(", ")}. Needs confirmation.`} /></p>}
            {v.kind === "obstruction" && <p className="mb0"><L es={`Obstrucción: grupos ${v.clusters.map((g) => g.join("+")).join(" vs ")}. Sin mayoría con evidencia.`} en={`Obstruction: groups ${v.clusters.map((g) => g.join("+")).join(" vs ")}. No evidenced majority.`} /></p>}
          </div>
        ))}
      </div>
      <p className={`form-msg mt1 ${r.escalate ? "err" : "ok"}`} aria-live="polite">
        {r.escalate
          ? <L es="No existe una reconciliación consistente con la evidencia disponible; requiere revisión humana." en="No reconciliation is consistent with the available evidence; human review required." />
          : <L es="Vista global construida. Los cambios propuestos se registran con evidencia y se aplican solo con aprobación." en="Global view built. Proposed changes are logged with evidence and applied only with approval." />}
      </p>
      <small><L es={`Tolerancias: peso ±${TOLERANCE.weightRel * 100}%, dimensiones ±${TOLERANCE.dimAbsCm} cm (independiente de orientación). Propuesta solo con ≥3 de 4 sistemas de acuerdo.`} en={`Tolerances: weight ±${TOLERANCE.weightRel * 100}%, dimensions ±${TOLERANCE.dimAbsCm} cm (orientation-independent). Proposal only when ≥3 of 4 systems agree.`} /></small>
    </div>
  );
}
