"use client";
import { useMemo, useState } from "react";
import { runDoc, DOC_STEPS, type DocKey } from "@/lib/sim/docPipeline";
import { SimNotice, L } from "./SimNotice";

const CASES: { k: DocKey; es: string; en: string }[] = [
  { k: "clean", es: "Factura consistente", en: "Consistent invoice" },
  { k: "mismatch", es: "Total no cuadra", en: "Total mismatch" },
  { k: "unknown", es: "Proveedor desconocido + datos inválidos", en: "Unknown supplier + invalid data" },
];

export function DocDemo() {
  const [k, setK] = useState<DocKey>("clean");
  const r = useMemo(() => runDoc(k), [k]);
  const failAt = r.failed.length ? 6 : -1;
  return (
    <div className="card">
      <SimNotice />
      <div className="seg" role="group" aria-label="Documento">
        {CASES.map((c) => <button key={c.k} aria-pressed={k === c.k} onClick={() => setK(c.k)}><L es={c.es} en={c.en} /></button>)}
      </div>
      <ol className="steps mt1">
        {DOC_STEPS.map((s, i) => <li key={s.es} className={i === failAt ? "fail" : "done"}><L es={s.es} en={s.en} /></li>)}
      </ol>
      <div className="split-2">
        <div>
          <h4><L es="Documento sintético (salida OCR)" en="Synthetic document (OCR output)" /></h4>
          <pre style={{ whiteSpace: "pre-wrap" }}>{r.text}</pre>
          <h4><L es="Campos extraídos" en="Extracted fields" /></h4>
          <dl className="kv">
            <dt>Folio</dt><dd>{r.extracted.folio ?? "—"}</dd>
            <dt><L es="Proveedor" en="Supplier" /></dt><dd>{r.extracted.supplier ?? "—"}</dd>
            <dt>Tax ID</dt><dd>{r.extracted.taxId ?? "—"}</dd>
            <dt><L es="Fecha" en="Date" /></dt><dd>{r.extracted.date ?? "—"}</dd>
            <dt>Total</dt><dd>{r.extracted.total?.toFixed(2) ?? "—"} {r.extracted.currency}</dd>
          </dl>
        </div>
        <div>
          <h4><L es="Validación independiente" en="Independent validation" /></h4>
          <ul className="clean grid" style={{ gap: "0.35rem" }}>
            {r.checks.map((c) => (
              <li key={c.id}><span className={`badge ${c.ok ? "st-real" : "st-vision"}`} style={c.ok ? undefined : { color: "#b4373a", background: "#fcf0f0" }}>{c.ok ? "OK" : "FAIL"}</span> <L es={c.es} en={c.en} /></li>
            ))}
          </ul>
          <div className={`form-msg mt1 ${r.decision === "auto_ok" ? "ok" : "err"}`} aria-live="polite">
            {r.decision === "auto_ok"
              ? <L es="Resultado: todas las reglas pasan. Se registra; una persona aprueba el pedido." en="Result: all rules pass. Logged; a person approves the order." />
              : <L es={`Resultado: ${r.failed.length} excepción(es). Escalado a revisión humana; nada se ejecuta automáticamente.`} en={`Result: ${r.failed.length} exception(s). Escalated to human review; nothing executes automatically.`} />}
          </div>
          <h4 className="mt1"><L es="Auditoría (cadena de hashes FNV-1a)" en="Audit (FNV-1a hash chain)" /></h4>
          <div className="table-wrap"><table><tbody>
            {r.audit.map((a) => <tr key={a.hash}><td className="mono">{a.hash}</td><td>{a.event}</td></tr>)}
          </tbody></table></div>
          <small><L es="FNV-1a ilustra el encadenamiento; en producción se usaría un hash criptográfico y almacenamiento append-only." en="FNV-1a illustrates chaining; production would use a cryptographic hash and append-only storage." /></small>
        </div>
      </div>
    </div>
  );
}
