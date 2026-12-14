import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";

export const metadata: Metadata = { title: "Alianza" };

const ROLES = [
  { name: "Kiilonova", is: { es: "Motor tecnológico: arquitectura semántica de agentes autoevolutivos.", en: "Technology engine: semantic architecture of self-evolving agents." }, does: { es: "Ingesta, OCR, PLN, grafos de conocimiento, orquestación, validación independiente, supervisión humana, auditoría, monitoreo de deriva.", en: "Ingestion, OCR, NLP, knowledge graphs, orchestration, independent validation, human oversight, audit, drift monitoring." }, not: { es: "No ejecuta operaciones financieras por sí mismo ni decide sin mandato.", en: "Does not execute financial operations by itself or decide without a mandate." } },
  { name: "Pay Mex", is: { es: "Plataforma comercial y de operación empresarial.", en: "Commercial and business operating platform." }, does: { es: "Comercio internacional, sourcing, coordinación de importaciones, Pay Mex Safe, infraestructura operativa, digitalización de PyMEs, servicios B2B.", en: "International trade, sourcing, import coordination, Pay Mex Safe, operating infrastructure, SME digitization, B2B services." }, not: { es: "No es banco, aseguradora, casa de bolsa, custodio, transmisor de dinero ni fondo regulado.", en: "Not a bank, insurer, broker-dealer, custodian, money transmitter or regulated fund." } },
  { name: "Quant Lab", is: { es: "Investigación y validación cuantitativa.", en: "Quantitative research and validation." }, does: { es: "Microestructura, ejecución, riesgo, fundamentos matemáticos, replay y paper trading.", en: "Microstructure, execution, risk, mathematical foundations, replay and paper trading." }, not: { es: "No publica backtests como resultados reales ni opera capital de terceros.", en: "Does not publish backtests as real results or trade third-party capital." } },
  { name: "Venture Studio", is: { es: "Creación y priorización de nuevas verticales.", en: "Creation and prioritization of new verticals." }, does: { es: "Matriz de 12 criterios, MVPs, pilotos y spin-offs cuando la evidencia lo justifique.", en: "12-criteria matrix, MVPs, pilots and spin-offs when evidence justifies." }, not: { es: "No construye 33 productos a la vez ni prioriza con puntuaciones inventadas.", en: "Does not build 33 products at once or prioritize with invented scores." } },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow={<T es="Plataforma" en="Platform" />} title="KIILONOVA × PAY MEX"
        lead={<T es="Inteligencia semántica autoevolutiva e infraestructura para comercio, finanzas operativas y transformación empresarial." en="Self-evolving semantic intelligence and infrastructure for commerce, operating finance and business transformation." />} />
      <Section>
        <div className="split-2">
          <div>
            <h2><T es="Tesis central" en="Core thesis" /></h2>
            <p><T es="Kiilonova es la arquitectura semántica de agentes autoevolutivos: interpreta información, construye contexto, coordina agentes especialistas, evalúa resultados y gobierna procesos con evidencia." en="Kiilonova is the semantic architecture of self-evolving agents: it interprets information, builds context, coordinates specialist agents, evaluates results and governs processes with evidence." /></p>
            <p><T es="Pay Mex es la plataforma de ejecución comercial y empresarial: convierte esa inteligencia en comercio internacional, sourcing, coordinación de importaciones, Pay Mex Safe, infraestructura financiera, digitalización de PyMEs, gobernanza de datos y servicios B2B." en="Pay Mex is the commercial and business execution platform: it turns that intelligence into international trade, sourcing, import coordination, Pay Mex Safe, financial infrastructure, SME digitization, data governance and B2B services." /></p>
          </div>
          <div className="card">
            <span className="eyebrow"><T es="Mensaje para inversionistas" en="Investor message" /></span>
            <p className="big mb0" style={{ fontSize: "1.3rem" }}><T es="“Una arquitectura de agentes semánticos verificables, desplegada en productos de comercio, infraestructura financiera y software empresarial.”" en="“A verifiable semantic-agent architecture, deployed in commerce, financial infrastructure and enterprise software products.”" /></p>
          </div>
        </div>
      </Section>
      <Section variant="alt" labelledBy="roles">
        <h2 id="roles"><T es="Quién hace qué — y qué no" en="Who does what — and what not" /></h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th></th><th><T es="Qué es" en="What it is" /></th><th><T es="Qué hace" en="What it does" /></th><th><T es="Qué no hace" en="What it does not do" /></th></tr></thead>
            <tbody>{ROLES.map((r) => (
              <tr key={r.name}><th scope="row">{r.name}</th><td><T es={r.is.es} en={r.is.en} /></td><td><T es={r.does.es} en={r.does.en} /></td><td><T es={r.not.es} en={r.not.en} /></td></tr>
            ))}</tbody>
          </table>
        </div>
      </Section>
      <Section labelledBy="gov">
        <h2 id="gov"><T es="Principios de gobierno" en="Governance principles" /></h2>
        <div className="grid g3">
          {[
            { es: "Mandatos y permisos", en: "Mandates and permissions", d: { es: "Las decisiones de inversión y ejecución permanecen bajo mandatos, controles deterministas y responsables autorizados.", en: "Investment and execution decisions stay under mandates, deterministic controls and authorized owners." } },
            { es: "Autoevolución gobernada", en: "Governed self-evolution", d: { es: "Nunca se despliega código auto-modificado en producción sin pruebas, revisión, aprobación, versionado y rollback.", en: "Self-modified code never reaches production without tests, review, approval, versioning and rollback." } },
            { es: "Evidencia antes que escala", en: "Evidence before scale", d: { es: "Primero demostrar, después escalar. Toda métrica indica fuente, periodo, metodología y si es real o simulada.", en: "Prove first, scale later. Every metric states source, period, method and whether real or simulated." } },
          ].map((x) => (
            <div key={x.es} className="card"><h3><T es={x.es} en={x.en} /></h3><p className="muted"><T es={x.d.es} en={x.d.en} /></p></div>
          ))}
        </div>
        <div className="btn-row">
          <Link href="/kiilonova" className="btn btn-outline">Kiilonova</Link>
          <Link href="/pay-mex" className="btn btn-outline">Pay Mex</Link>
          <Link href="/technology" className="btn btn-outline"><T es="Arquitectura técnica" en="Technical architecture" /></Link>
        </div>
      </Section>
    </>
  );
}
