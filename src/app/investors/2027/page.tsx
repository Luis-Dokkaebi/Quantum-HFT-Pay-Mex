import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { InvestorModel } from "@/components/InvestorModel";

export const metadata: Metadata = { title: "Tesis 2027" };

const SEPARATE: [string, string][] = [["Capital de la startup", "Startup capital"], ["Capital del fondo de trading", "Trading fund capital"], ["Capital de trabajo de Pay Mex", "Pay Mex working capital"], ["Fondos de clientes", "Client funds"], ["Reservas de seguro", "Insurance reserves"], ["Dinero en tránsito", "Money in transit"]];
const STRUCTS: [string, string][] = [["Equity en sociedad tecnológica", "Equity in the technology company"], ["Inversión en vertical", "Investment in a vertical"], ["Contrato de licencia", "License agreement"], ["Joint venture", "Joint venture"], ["Venture studio", "Venture studio"], ["Revenue share", "Revenue share"], ["Financiamiento por hitos", "Milestone-based financing"]];
const ROADMAP: { q: string; es: string; en: string }[] = [
  { q: "Q1 2027", es: "Entrevistas con clientes objetivo; acceso legal a datos; elección de 2 pilotos.", en: "Target customer interviews; legal data access; choose 2 pilots." },
  { q: "Q2 2027", es: "Pilotos Quant Research OS y FX Shield/Dynamic con benchmarks acordados.", en: "Quant Research OS and FX Shield/Dynamic pilots with agreed benchmarks." },
  { q: "Q3 2027", es: "Execution Lab en replay/paper con datos autorizados; data room completo.", en: "Execution Lab on replay/paper with authorized data; complete data room." },
  { q: "Q4 2027", es: "Decisión de inversión/spin-off por vertical según evidencia.", en: "Per-vertical investment/spin-off decision based on evidence." },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ href: "/investors", label: "Investors" }]} eyebrow={<T es="Tesis 2027" en="2027 thesis" />}
        title={<T es="Construir valor con evidencia: primero demostrar, después escalar" en="Build value with evidence: prove first, then scale" />}
        lead={<T es="Sin retorno esperado prometido. Escenarios, dilución, riesgos, derechos, gobierno y rutas de salida con supuestos explícitos." en="No promised expected return. Scenarios, dilution, risks, rights, governance and exit paths with explicit assumptions." />} />
      <Section>
        <h2><T es="Roadmap propuesto" en="Proposed roadmap" /></h2>
        <div className="grid g4">{ROADMAP.map((r) => <div key={r.q} className="card"><span className="eyebrow">{r.q}</span><p className="mb0"><T es={r.es} en={r.en} /></p></div>)}</div>
      </Section>
      <Section variant="alt">
        <h2><T es="Modelo de capital por escenarios" en="Scenario capital model" /></h2>
        <InvestorModel />
      </Section>
      <Section>
        <div className="grid g2">
          <div className="card"><h3><T es="Separar estrictamente" en="Strictly segregate" /></h3><ul className="checks">{SEPARATE.map(([es, en]) => <li key={es}><T es={es} en={en} /></li>)}</ul>
            <small><T es="Reservas de riesgo solo si existe estructura legal y financiera adecuada." en="Risk reserves only with an adequate legal and financial structure." /></small></div>
          <div className="card"><h3><T es="Estructuras a evaluar con asesores" en="Structures to evaluate with advisers" /></h3><ul className="checks">{STRUCTS.map(([es, en]) => <li key={es}><T es={es} en={en} /></li>)}</ul></div>
        </div>
      </Section>
    </>
  );
}
