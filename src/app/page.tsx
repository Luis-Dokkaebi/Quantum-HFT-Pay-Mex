import Link from "next/link";
import { T } from "@/components/T";
import { Status } from "@/components/Status";
import { StatusLegend } from "@/components/StatusLegend";
import { TruthTable } from "@/components/TruthTable";
import { Section } from "@/components/PageHero";
import { PRODUCTS } from "@/content/products";
import { VENTURES } from "@/content/ventures";
import { DEMOS } from "@/content/demos";
import { OrquestacionN4 } from "@/components/OrquestacionN4";
import { DualidadN4 } from "@/components/DualidadN4";
import { VentureN4 } from "@/components/VentureN4";

const PILLARS = [
  { href: "/kiilonova", t: "Kiilonova", role: { es: "Motor tecnológico", en: "Technology engine" }, d: { es: "Interpreta información, construye contexto, coordina agentes especialistas, evalúa resultados y gobierna procesos con evidencia.", en: "Interprets information, builds context, coordinates specialist agents, evaluates results and governs processes with evidence." } },
  { href: "/pay-mex", t: "Pay Mex", role: { es: "Plataforma comercial y de operación", en: "Commercial and operating platform" }, d: { es: "Convierte esa inteligencia en comercio internacional, sourcing, importaciones, infraestructura operativa y servicios B2B.", en: "Turns that intelligence into international trade, sourcing, imports, operating infrastructure and B2B services." } },
  { href: "/quant-lab", t: "Quant Lab", role: { es: "Investigación y validación cuantitativa", en: "Quantitative research and validation" }, d: { es: "Microestructura, ejecución, riesgo y fundamentos matemáticos. HFT primero como investigación, replay y paper trading.", en: "Microstructure, execution, risk and mathematical foundations. HFT first as research, replay and paper trading." } },
  { href: "/venture-studio", t: "Venture Studio", role: { es: "Creación y priorización de verticales", en: "Vertical creation and prioritization" }, d: { es: "33 oportunidades evaluadas con una matriz explícita. Se valida antes de construir; se escala solo con evidencia.", en: "33 opportunities scored with an explicit matrix. Validate before building; scale only with evidence." } },
];

const FLOW = [
  { es: "Interpretar", en: "Interpret", d: { es: "OCR, extracción y PLN con procedencia.", en: "OCR, extraction and NLP with provenance." } },
  { es: "Contextualizar", en: "Contextualize", d: { es: "Grafo semántico con fuente, fecha y confianza.", en: "Semantic graph with source, date and confidence." } },
  { es: "Coordinar", en: "Coordinate", d: { es: "Agentes especialistas con permisos acotados.", en: "Specialist agents with scoped permissions." } },
  { es: "Validar", en: "Validate", d: { es: "Validación independiente y controles deterministas.", en: "Independent validation and deterministic controls." } },
  { es: "Ejecutar con control", en: "Execute under control", d: { es: "Aprobación humana, límites y auditoría.", en: "Human approval, limits and audit." } },
];

export default function Home() {
  const priority = VENTURES.filter((v) => v.priority).sort((a, b) => (a.priority! < b.priority! ? -1 : 1));
  return (
    <>
      <VentureN4 venture="04" />
      <OrquestacionN4 sitio="Pay Mex Quantum HFT" modulo="Ejecución cuantitativa de alta frecuencia" />
      <DualidadN4 sitio="Pay Mex Quantum HFT" modulo="Ejecución cuantitativa de alta frecuencia" />
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">KIILONOVA × PAY MEX · <T es="Alianza propuesta · Horizonte 2027" en="Proposed alliance · 2027 horizon" /></span>
            <h1 id="hero-title"><T es="Inteligencia que conecta empresas, mercados y operaciones." en="Intelligence that connects companies, markets and operations." /></h1>
            <p className="lead"><T es="Kiilonova interpreta, coordina y valida. Pay Mex convierte esa inteligencia en comercio, infraestructura operativa y soluciones empresariales." en="Kiilonova interprets, coordinates and validates. Pay Mex turns that intelligence into commerce, operating infrastructure and business solutions." /></p>
            <div className="btn-row">
              <Link className="btn btn-primary" href="/alianza"><T es="Explorar la plataforma" en="Explore the platform" /></Link>
              <Link className="btn btn-ghost" href="/investors/2027"><T es="Conocer la tesis 2027" en="Read the 2027 thesis" /></Link>
            </div>
          </div>
          <aside className="card" aria-label="Estado">
            <h3 className="mt0"><T es="Cómo leer este sitio" en="How to read this site" /></h3>
            <p className="muted" style={{ fontSize: "0.92rem" }}><T es="Cada elemento lleva una etiqueta de estado. No se declaran clientes, ingresos, licencias ni resultados." en="Every item carries a status label. No clients, revenue, licenses or results are claimed." /></p>
            <StatusLegend />
          </aside>
        </div>
      </section>

      <Section labelledBy="pillars">
        <span className="eyebrow"><T es="La alianza" en="The alliance" /></span>
        <h2 id="pillars"><T es="De información fragmentada a operaciones inteligentes" en="From fragmented information to intelligent operations" /></h2>
        <p className="lead"><T es="No es una colección de chatbots. Es una infraestructura reusable de inteligencia, integración, validación y ejecución, con verticales que pueden probarse, monetizarse y, cuando tenga sentido, convertirse en spin-offs." en="Not a collection of chatbots. A reusable infrastructure for intelligence, integration, validation and execution, with verticals that can be tested, monetized and, when it makes sense, spun off." /></p>
        <div className="grid g4 mt2">
          {PILLARS.map((p) => (
            <Link key={p.href} href={p.href} className="card link">
              <span className="eyebrow"><T es={p.role.es} en={p.role.en} /></span>
              <h3>{p.t}</h3>
              <p className="muted"><T es={p.d.es} en={p.d.en} /></p>
            </Link>
          ))}
        </div>
      </Section>

      <Section variant="dark" labelledBy="flow">
        <h2 id="flow"><T es="Cada decisión, un objeto trazable" en="Every decision, a traceable object" /></h2>
        <ol className="grid g4" style={{ listStyle: "none", padding: 0, gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
          {FLOW.map((f, i) => (
            <li key={f.es} className="card">
              <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
              <h3><T es={f.es} en={f.en} /></h3>
              <p><T es={f.d.es} en={f.d.en} /></p>
            </li>
          ))}
        </ol>
        <p className="mt1"><T es="Ningún agente de lenguaje natural puede saltarse el Risk Engine ni el Execution Gateway. Nada auto-modificado llega a producción sin pruebas, revisión, aprobación, versionado y rollback." en="No natural-language agent can bypass the Risk Engine or the Execution Gateway. Nothing self-modified reaches production without tests, review, approval, versioning and rollback." /></p>
      </Section>

      <Section labelledBy="products">
        <span className="eyebrow">Pay Mex</span>
        <h2 id="products"><T es="Soluciones" en="Solutions" /></h2>
        <div className="grid g3">
          {PRODUCTS.map((p) => (
            <Link key={p.slug} href={`/productos/${p.slug}`} className="card link">
              <div className="card-top"><h3 className="mb0">{p.name}</h3><Status s={p.status} /></div>
              <p className="muted"><T es={p.tagline.es} en={p.tagline.en} /></p>
            </Link>
          ))}
        </div>
      </Section>

      <Section variant="alt" labelledBy="ventures">
        <div className="split-2">
          <div>
            <span className="eyebrow">Venture Studio</span>
            <h2 id="ventures"><T es="33 oportunidades, cinco para validar primero" en="33 opportunities, five to validate first" /></h2>
            <p><T es="No se construyen 33 productos a la vez. Prioridad inicial sugerida para validar con entrevistas, datos y costos reales:" en="We do not build 33 products at once. Suggested initial priority, to validate with interviews, data and real costs:" /></p>
            <div className="btn-row"><Link className="btn btn-outline" href="/venture-studio/portfolio"><T es="Explorar y comparar los 33" en="Explore and compare all 33" /></Link></div>
          </div>
          <ol className="clean grid" style={{ gap: "0.6rem" }}>
            {priority.map((v) => (
              <li key={v.id} className="card" style={{ padding: "0.9rem 1rem" }}>
                <div className="card-top mb0"><strong>{v.priority}. <T es={v.name.es} en={v.name.en} /> <small>#{v.id}</small></strong><Status s={v.status} /></div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section labelledBy="demos">
        <span className="eyebrow"><T es="Demostraciones" en="Demonstrations" /></span>
        <h2 id="demos"><T es="Siete demos con datos sintéticos" en="Seven demos with synthetic data" /></h2>
        <div className="grid g3">
          {DEMOS.map((d) => (
            <Link key={d.id} href={`/demo#${d.id}`} className="card link">
              <div className="card-top"><span className="eyebrow mb0">Demo {d.n}</span><Status s="demo" /></div>
              <h3><T es={d.title.es} en={d.title.en} /></h3>
              <p className="muted"><T es={d.flow.es} en={d.flow.en} /></p>
            </Link>
          ))}
        </div>
      </Section>

      <Section variant="alt" labelledBy="truth">
        <h2 id="truth"><T es="Qué está conectado y qué está simulado" en="What is connected and what is simulated" /></h2>
        <TruthTable />
        <div className="btn-row">
          <Link className="btn btn-outline" href="/investors"><T es="Centro de inversionistas" en="Investor center" /></Link>
          <Link className="btn btn-outline" href="/contact"><T es="Solicitar reunión" en="Request a meeting" /></Link>
        </div>
      </Section>
    </>
  );
}
