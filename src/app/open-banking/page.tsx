import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { Status } from "@/components/Status";
import { VENTURES } from "@/content/ventures";

export const metadata: Metadata = { title: "Open Banking" };

export default function Page() {
  const items = VENTURES.filter((v) => v.group === "openbanking");
  return (
    <>
      <PageHero eyebrow="Open Banking" title={<T es="Tres productos sobre datos consentidos" en="Three products on consented data" />}
        lead={<T es="Cualquier movimiento o inversión se hace por proveedor autorizado y con consentimiento explícito. Pay Mex no aprueba ni desembolsa crédito por cuenta propia." en="Any movement or investment goes through an authorized provider with explicit consent. Pay Mex does not approve or disburse credit on its own." />} />
      <Section>
        <div className="grid g3">
          {items.map((v) => (
            <article key={v.id} className="card">
              <div className="card-top"><span className="tag">#{v.id}</span><Status s={v.status} /></div>
              <h3><T es={v.name.es} en={v.name.en} /></h3>
              <p className="muted"><T es={v.thesis.es} en={v.thesis.en} /></p>
              <dl className="kv" style={{ gridTemplateColumns: "1fr" }}>
                <dt>KPI</dt><dd>{v.kpi}</dd>
                <dt><T es="Monetización" en="Monetization" /></dt><dd>{v.revenue}</dd>
                <dt><T es="Límite" en="Boundary" /></dt><dd>{v.risks}</dd>
              </dl>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
