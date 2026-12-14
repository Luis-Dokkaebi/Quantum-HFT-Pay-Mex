import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { Status } from "@/components/Status";
import { AgentGraph } from "@/components/AgentGraph";
import { AGENT_ARCHITECTURE_TARGET, EVOLUTION_CYCLE } from "@/content/agents";

export const metadata: Metadata = { title: "Kiilonova" };

const CAPS: [string, string][] = [
  ["Ingesta y comprensión documental", "Document ingestion and understanding"], ["OCR y extracción estructurada", "OCR and structured extraction"],
  ["PLN y razonamiento semántico", "NLP and semantic reasoning"], ["Normalización y calidad de datos", "Data normalization and quality"],
  ["Grafos de conocimiento", "Knowledge graphs"], ["Orquestación de agentes y subagentes", "Agent and sub-agent orchestration"],
  ["Descomposición recursiva de tareas", "Recursive task decomposition"], ["Validación independiente", "Independent validation"],
  ["Supervisión humana", "Human oversight"], ["Gobernanza, auditoría y trazabilidad", "Governance, audit and traceability"],
  ["Monitoreo de errores y deriva", "Error and drift monitoring"], ["Experimentación en sandbox", "Sandbox experimentation"],
  ["Conectores a ERP, CRM, PIM, OMS, WMS, SQL, APIs y sistemas heredados", "Connectors to ERP, CRM, PIM, OMS, WMS, SQL, APIs and legacy systems"],
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow={<T es="Motor tecnológico" en="Technology engine" />} title="Kiilonova"
        lead={<T es="Arquitectura semántica de agentes autoevolutivos: interpreta, coordina, valida y gobierna con evidencia." en="Semantic architecture of self-evolving agents: interprets, coordinates, validates and governs with evidence." />} />
      <Section>
        <div className="card-top"><h2 className="mb0"><T es="Capacidades" en="Capabilities" /></h2><Status s="dev" /></div>
        <p className="muted"><T es="Estado operativo de cada capacidad por confirmar con evidencia del equipo Kiilonova antes de publicarse como verificado." en="Operating status of each capability to be confirmed with Kiilonova team evidence before being published as verified." /></p>
        <ul className="grid g3 clean">
          {CAPS.map(([es, en]) => <li key={es} className="card" style={{ padding: "0.85rem 1rem" }}><T es={es} en={en} /></li>)}
        </ul>
      </Section>
      <Section variant="alt" labelledBy="agents">
        <div className="card-top"><h2 id="agents" className="mb0"><T es="Red de agentes especialistas" en="Specialist agent network" /></h2><Status s="vision" /></div>
        <p><T es={`Se muestran 20 agentes de referencia. La cifra de ${AGENT_ARCHITECTURE_TARGET.toLocaleString("es-MX")} agentes es un objetivo arquitectónico configurable, no un despliegue en producción.`} en={`20 reference agents are shown. The figure of ${AGENT_ARCHITECTURE_TARGET.toLocaleString("en-US")} agents is a configurable architectural target, not a production deployment.`} /></p>
        <AgentGraph />
      </Section>
      <Section labelledBy="evo">
        <h2 id="evo"><T es="Ciclo de autoevolución controlada" en="Controlled self-evolution cycle" /></h2>
        <p className="lead"><T es="La autoevolución es un proceso gobernado de investigación y actualización, no una autorización ilimitada para reescribir producción." en="Self-evolution is a governed research and update process, not unlimited authorization to rewrite production." /></p>
        <ol className="steps">{EVOLUTION_CYCLE.map((s) => <li key={s.es}><T es={s.es} en={s.en} /></li>)}</ol>
      </Section>
    </>
  );
}
