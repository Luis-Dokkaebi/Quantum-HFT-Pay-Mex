import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { TruthTable } from "@/components/TruthTable";

export const metadata: Metadata = { title: "Inversionistas" };

const QA: { q: [string, string]; a: [string, string]; href?: string }[] = [
  { q: ["Qué problema se resuelve", "What problem is solved"], a: ["Información fragmentada entre documentos, sistemas y mercados que impide decisiones trazables en comercio exterior, tesorería y fondos cuantitativos.", "Information fragmented across documents, systems and markets prevents traceable decisions in trade, treasury and quant funds."] },
  { q: ["Qué producto se construye", "What product is built"], a: ["Una capa reusable de agentes semánticos con validación y gobernanza (Kiilonova) y verticales comerciales (Pay Mex) que la monetizan.", "A reusable semantic-agent layer with validation and governance (Kiilonova) and commercial verticals (Pay Mex) that monetize it."], href: "/alianza" },
  { q: ["Por qué la combinación es diferenciada", "Why the combination is differentiated"], a: ["Motor tecnológico + canal comercial + laboratorio cuantitativo comparten componentes: cada piloto alimenta a los demás.", "Technology engine + commercial channel + quant lab share components: every pilot feeds the others."] },
  { q: ["Quién paga", "Who pays"], a: ["Importadores y PyMEs (SaaS y por operación), tesorerías, fondos y equipos cuantitativos (licencias), socios autorizados (servicios B2B). Por validar.", "Importers and SMEs (SaaS and per operation), treasuries, funds and quant teams (licenses), authorized partners (B2B services). To be validated."] },
  { q: ["Cómo se monetiza", "How it is monetized"], a: ["SaaS empresarial, licencias, integración, tarifas por operación coordinada, API y analítica, participación en spin-offs sujeta a contratos.", "Enterprise SaaS, licenses, integration, per-operation fees, API and analytics, spin-off participation subject to contracts."] },
  { q: ["Qué evidencia existe", "What evidence exists"], a: ["Este sitio, 7 demos sintéticas y prototipos de código con pruebas (C++ y Rust). No hay clientes, ingresos ni pilotos en curso declarados.", "This site, 7 synthetic demos and tested code prototypes (C++ and Rust). No clients, revenue or running pilots are claimed."], href: "/legal" },
  { q: ["Qué falta validar", "What remains to validate"], a: ["Dolor económico, disposición de pago, acceso legal a datos, costo de servir y estado operativo de Kiilonova con evidencia.", "Economic pain, willingness to pay, legal data access, cost to serve and Kiilonova operating status with evidence."] },
  { q: ["Qué riesgos existen", "What risks exist"], a: ["Regulatorio, ejecución, concentración de equipo, acceso a datos, ciclos de venta largos, sobreextensión en 33 ideas.", "Regulatory, execution, team concentration, data access, long sales cycles, overextension across 33 ideas."] },
  { q: ["Qué capital se requiere y para qué", "What capital is needed and for what"], a: ["Se define con presupuesto real y cap table; modelo editable por escenarios en Tesis 2027.", "Defined with a real budget and cap table; editable scenario model in the 2027 Thesis."], href: "/investors/2027" },
  { q: ["Qué hitos desbloquea", "What milestones it unlocks"], a: ["A: pilotos validados; B: primeros contratos y Execution Lab en paper; C: verticales con tracción y posibles spin-offs.", "A: validated pilots; B: first contracts and Execution Lab on paper; C: verticals with traction and possible spin-offs."], href: "/investors/2027" },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow={<T es="Inversionistas" en="Investors" />} title={<T es="Centro de inversionistas" en="Investor center" />}
        lead={<T es="“Entiendo el problema, la arquitectura, los productos monetizables, los riesgos, puedo revisar la evidencia y sé cuál sería el siguiente paso para validar una inversión en 2027.”" en="“I understand the problem, the architecture, the monetizable products and the risks; I can review the evidence and I know the next step to validate an investment in 2027.”" />}>
        <div className="btn-row"><Link className="btn btn-primary" href="/investors/2027"><T es="Tesis y modelo 2027" en="2027 thesis and model" /></Link><Link className="btn btn-ghost" href="/data-room"><T es="Data room" en="Data room" /></Link></div>
      </PageHero>
      <Section>
        <div className="grid g2">
          {QA.map((x) => (
            <div key={x.q[0]} className="card">
              <h3><T es={x.q[0]} en={x.q[1]} /></h3>
              <p className="muted"><T es={x.a[0]} en={x.a[1]} /></p>
              {x.href && <Link href={x.href}><T es="Ver más" en="See more" /></Link>}
            </div>
          ))}
        </div>
      </Section>
      <Section variant="alt">
        <h2><T es="Evidencia: qué es real y qué es simulado" en="Evidence: what is real and what is simulated" /></h2>
        <TruthTable />
      </Section>
    </>
  );
}
