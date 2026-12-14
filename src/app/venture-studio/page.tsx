import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { Status } from "@/components/Status";
import { VENTURES, GROUPS, CRITERIA, type VentureGroup } from "@/content/ventures";

export const metadata: Metadata = { title: "Venture Studio" };

export default function Page() {
  const priority = VENTURES.filter((v) => v.priority).sort((a, b) => a.priority!.localeCompare(b.priority!));
  return (
    <>
      <PageHero eyebrow="Venture Studio" title={<T es="Creación y priorización de verticales" en="Creating and prioritizing verticals" />}
        lead={<T es="33 oportunidades. No se construyen a la vez: se evalúan con 12 criterios y se validan con entrevistas, datos, acceso a clientes y costos reales." en="33 opportunities. Not built at once: scored on 12 criteria and validated with interviews, data, customer access and real costs." />}>
        <div className="btn-row"><Link className="btn btn-primary" href="/venture-studio/portfolio"><T es="Explorar y comparar portafolio" en="Explore and compare portfolio" /></Link></div>
      </PageHero>
      <Section>
        <h2><T es="Prioridad inicial sugerida para validar" en="Suggested initial validation priority" /></h2>
        <div className="grid g3">
          {priority.map((v) => (
            <div key={v.id} className="card">
              <div className="card-top"><span className="big">{v.priority}</span><Status s={v.status} /></div>
              <h3><T es={v.name.es} en={v.name.en} /> <small>#{v.id}</small></h3>
              <p className="muted"><T es={v.thesis.es} en={v.thesis.en} /></p>
            </div>
          ))}
        </div>
        <p className="notice mt1"><T es="La priorización final debe surgir de entrevistas, datos, acceso a clientes y costos reales; no de una puntuación inventada." en="Final prioritization must come from interviews, data, customer access and real costs; not from an invented score." /></p>
      </Section>
      <Section variant="alt">
        <div className="split-2">
          <div>
            <h2><T es="Matriz de priorización (1–5)" en="Prioritization matrix (1–5)" /></h2>
            <ul className="checks">{CRITERIA.map((c) => <li key={c.key}><T es={c.es} en={c.en} />{c.inverse && <small> — <T es="se invierte al sumar" en="inverted when summing" /></small>}</li>)}</ul>
          </div>
          <div>
            <h2><T es="Grupos" en="Groups" /></h2>
            {(Object.keys(GROUPS) as VentureGroup[]).map((g) => (
              <div key={g} className="card" style={{ marginBottom: "0.6rem" }}>
                <strong><T es={GROUPS[g].es} en={GROUPS[g].en} /></strong>
                <div className="pill-list mt1">{VENTURES.filter((v) => v.group === g).map((v) => <span key={v.id} className="tag">#{v.id} {v.name.es}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
