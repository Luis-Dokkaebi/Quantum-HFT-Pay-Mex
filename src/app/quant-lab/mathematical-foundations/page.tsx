import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { MATH } from "@/content/math";

export const metadata: Metadata = { title: "Mathematical Foundations" };

const FIELDS: { k: "hypothesis" | "data" | "method" | "metric" | "useCase"; es: string; en: string }[] = [
  { k: "hypothesis", es: "Hipótesis", en: "Hypothesis" }, { k: "data", es: "Dato", en: "Data" },
  { k: "method", es: "Metodología", en: "Method" }, { k: "metric", es: "Métrica", en: "Metric" }, { k: "useCase", es: "Caso de uso", en: "Use case" },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ href: "/quant-lab", label: "Quant Lab" }]} eyebrow="Mathematical Foundations"
        title={<T es="De estructuras abstractas a sistemas financieros verificables" en="From abstract structures to verifiable financial systems" />}
        lead={<T es="El objetivo no es impresionar con nombres de teoremas, sino construir modelos útiles, comprobables y conectados con decisiones operativas." en="The goal is not to impress with theorem names but to build useful, testable models connected to operating decisions." />} />
      <Section>
        <div className="notice">
          <T es="Inspiración metodológica en el estilo de unificación de Alexander Grothendieck: buscar estructuras profundas y un lenguaje matemático común entre dominios. No se afirma que él habría elegido estas técnicas ni se usa su nombre como aval." en="Methodological inspiration from Alexander Grothendieck's unifying style: seeking deep structures and a common mathematical language across domains. We do not claim he would have chosen these techniques, nor use his name as an endorsement." />
        </div>
        <p className="muted"><T es="Detalle de cada rama en español; la versión en inglés de las fichas está pendiente." en="Branch details are in Spanish; English versions of the cards are pending." /></p>
        {MATH.map((m) => (
          <details key={m.key} className="acc" id={`rama-${m.key}`}>
            <summary><span><span className="tag">{m.key}</span> <T es={m.title.es} en={m.title.en} /></span></summary>
            <div>
              <p>{m.idea}</p>
              <dl className="kv">
                {FIELDS.map((f) => (<Fragment key={f.k}><dt><T es={f.es} en={f.en} /></dt><dd>{m[f.k]}</dd></Fragment>))}
                <dt><T es="Precaución" en="Caution" /></dt><dd>{m.caution}</dd>
              </dl>
              {m.demo && <p className="mt1 mb0"><Link href={`/demo#${m.demo}`}><T es="Ver demo relacionada" en="See related demo" /></Link></p>}
            </div>
          </details>
        ))}
      </Section>
    </>
  );
}
