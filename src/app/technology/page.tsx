import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { Status } from "@/components/Status";
import { ArchDiagram } from "@/components/ArchDiagram";

export const metadata: Metadata = { title: "Tecnología" };

const LANGS = [
  { t: "Rust", s: "proto" as const, role: { es: "Núcleo seguro de servicios y orquestación", en: "Safe core for services and orchestration" },
    uses: "Agentes y orquestación · conectores · mensajería · validación de esquemas · estados y permisos · APIs de latencia moderada · eventos · riesgo y límites.",
    crit: "Ownership/borrowing · tipos fuertes para unidades y monedas · enums de estado · Result/Option · runtime async elegido por benchmark · serialización versionada · fuzzing y property testing · auditoría de dependencias · unsafe mínimo y documentado (#![forbid(unsafe_code)] en el prototipo).",
    repo: "engine/rust — Money tipado (USD/MXN/BTC sin mezcla implícita), Pre-Trade Risk Gate y ExecutionGateway solo-paper. 13 pruebas incl. propiedad sobre 20,000 órdenes." },
  { t: "C++", s: "proto" as const, role: { es: "Camino crítico de baja latencia", en: "Low-latency critical path" },
    uses: "Adaptadores de mercado · parser de feeds binarios · book builder · riesgo rápido · simulador de ejecución · solo donde la medición demuestre que C++ es necesario.",
    crit: "C++20 · RAII · memoria explícita · sin asignaciones en rutas críticas cuando sea razonable · estructuras cache-friendly · p50/p99/p99.9 · perfilado · estrés · sanitizers y análisis estático · no asumir latencia determinista por usar C++.",
    repo: "engine/cpp — Order book con validación de secuencia, deduplicación, replay CSV determinista, benchmark con percentiles; pruebas con ASan/UBSan." },
  { t: "ROOT (CERN)", s: "dev" as const, role: { es: "Investigación, análisis y visualización científica", en: "Research, analysis and scientific visualization" },
    uses: "Análisis estadístico de grandes muestras · histogramas · ajuste de modelos · simulaciones · distribuciones de pérdidas · reproducibilidad.",
    crit: "Nunca en el camino de ejecución HFT: la ruta productiva de baja latencia es independiente y mínima.",
    repo: "engine/root — latency_hist.C (distribución de latencia del benchmark) y tail_risk.C (ES + ajuste GPD). No ejecutadas en CI: ROOT no está instalado en el entorno de build." },
];

const INTEROP = ["APIs versionadas", "Protobuf/FlatBuffers evaluados por benchmark", "FFI Rust/C++ solo donde se justifique", "Contratos de datos explícitos", "Unidades tipadas: USD, MXN, BTC, bps, ticks, lotes, contratos", "Timestamps con zona, precisión y fuente", "IDs únicos de orden y evento", "Secuencias y duplicados", "Backpressure", "Circuit breakers", "Reintentos idempotentes", "Dead-letter queues", "Reconciliación de eventos"];
const SERVICES = ["Market Data Gateway (C++)", "Normalizador de eventos y reloj", "Order Book Engine (C++)", "Feature & Signal Service (Rust/C++)", "Semantic Context Graph (Rust)", "Risk Engine (C++ o Rust según benchmark)", "Strategy Sandbox", "Portfolio & Exposure Service (Rust)", "Execution Gateway", "Audit Ledger", "Monitoring & Observability", "Research Lake / ROOT", "Agent Orchestrator (Rust)", "Human Approval Console"];

export default function Page() {
  return (
    <>
      <PageHero eyebrow={<T es="Tecnología" en="Technology" />} title={<T es="Arquitectura políglota: Rust + C++ + ROOT" en="Polyglot architecture: Rust + C++ + ROOT" />}
        lead={<T es="Los lenguajes se eligen por las propiedades que aportan, no por prestigio. Cada servicio tiene límites claros." en="Languages are chosen for the properties they bring, not prestige. Every service has clear boundaries." />} />
      <Section>
        <div className="grid g3">
          {LANGS.map((l) => (
            <article key={l.t} className="card">
              <div className="card-top"><h3 className="mb0">{l.t}</h3><Status s={l.s} /></div>
              <p><strong><T es={l.role.es} en={l.role.en} /></strong></p>
              <p className="muted" style={{ fontSize: "0.92rem" }}><strong><T es="Usos: " en="Uses: " /></strong>{l.uses}</p>
              <p className="muted" style={{ fontSize: "0.92rem" }}><strong><T es="Criterios: " en="Criteria: " /></strong>{l.crit}</p>
              <p className="mb0" style={{ fontSize: "0.92rem" }}><strong><T es="En este repo: " en="In this repo: " /></strong>{l.repo}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section variant="alt">
        <div className="split-2">
          <div>
            <h2><T es="Arquitectura lógica (14 servicios)" en="Logical architecture (14 services)" /></h2>
            <ol>{SERVICES.map((s) => <li key={s}>{s}</li>)}</ol>
            <h3><T es="Interoperabilidad" en="Interoperability" /></h3>
            <div className="pill-list">{INTEROP.map((s) => <span key={s} className="tag">{s}</span>)}</div>
          </div>
          <ArchDiagram />
        </div>
      </Section>
      <Section>
        <h2><T es="Sitio web" en="Website" /></h2>
        <p><T es="Next.js (App Router) + TypeScript, renderizado estático donde es posible, bilingüe sin duplicar rutas, simulaciones deterministas en el navegador con pruebas unitarias (Vitest), cabeceras de seguridad y despliegue en Vercel." en="Next.js (App Router) + TypeScript, static rendering where possible, bilingual without duplicated routes, deterministic in-browser simulations with unit tests (Vitest), security headers and deployment on Vercel." /></p>
      </Section>
    </>
  );
}
