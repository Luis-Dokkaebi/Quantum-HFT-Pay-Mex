import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { Status } from "@/components/Status";

export const metadata: Metadata = { title: "Propuesta 2027 (privada)", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ href: "/data-room/vault", label: "Data room" }]} eyebrow={<Status s="pilot" />}
        title="Propuesta de colaboración estratégica 2027 — Kiilonova × Pay Mex × Ecosistema cuantitativo"
        lead="Documento privado, sobrio y no enviado automáticamente. Borrador sujeto a revisión." />
      <Section>
        <div className="notice risk">
          Este borrador no afirma que el destinatario haya aceptado, invertido, asesore o forme parte de la alianza. La trayectoria del destinatario
          fue proporcionada por el solicitante y no está verificada: no debe publicarse sin confirmación y permiso expreso (nombre, fotografía,
          logos y referencias). No se insinúa respaldo de ninguna institución mencionada. No se describen problemas internos de su fondo; las
          áreas de trabajo son hipótesis del sector a validar.
        </div>
        <article className="card" style={{ maxWidth: "72ch" }}>
          <p>Gerardo:</p>
          <p>Queremos explorar una colaboración entre una arquitectura de agentes semánticos autoevolutivos y una plataforma de comercio e infraestructura empresarial.</p>
          <p>La propuesta no busca sustituir un motor cuantitativo ni vender un chatbot. Busca construir una capa que conecte datos heterogéneos, contexto semántico, modelos cuantitativos, validación y gobernanza, para que cada hipótesis y decisión pueda ser reproducida, evaluada y auditada.</p>
          <p>Kiilonova puede aportar la capa de orquestación, semántica, evaluación y trazabilidad. Pay Mex puede llevar capacidades seleccionadas a comercio internacional, tesorería operativa, protección de operaciones, digitalización de PyMEs y servicios B2B.</p>
          <p>Proponemos evaluar dos pilotos iniciales:</p>
          <ol>
            <li>Quant Research OS: reproducibilidad, validación de modelos, monitoreo de drift y auditoría de decisiones.</li>
            <li>FX Shield / Pay Mex Dynamic: exposición cambiaria, costo aterrizado, riesgo de importación y escenarios operativos.</li>
          </ol>
          <p>Como tercera línea, proponemos un Market Microstructure &amp; Execution Lab, inicialmente en replay y paper trading, para medir calidad de datos, impacto, latencia, liquidez y costos de ejecución.</p>
          <p>La colaboración se estructuraría por hitos, con datos autorizados, benchmarks acordados, límites de riesgo, propiedad intelectual definida, responsables claros y resultados auditables. La inversión o creación de spin-offs se evaluaría después de validar el valor de cada piloto.</p>
          <p className="mb0">Nuestra tesis para 2027 es construir valor con evidencia: primero demostrar, después escalar.</p>
        </article>
        <h2 className="mt2">Enfoque de acercamiento</h2>
        <p>“Queremos explorar si una capa de agentes semánticos, validación y gobernanza puede complementar la infraestructura cuantitativa existente, y si Pay Mex puede convertir capacidades seleccionadas en productos B2B con clientes y métricas verificables.” No afirmamos conocer cómo están construidos sus sistemas ni sus pérdidas o cuellos de botella particulares.</p>
        <h2>Antes de enviar</h2>
        <ul className="checks">
          <li>Confirmar con el destinatario trayectoria, cargos y autorizaciones.</li>
          <li>Obtener permiso para usar nombre, fotografía, logos o referencias.</li>
          <li>Revisión legal del documento y de la estructura propuesta.</li>
          <li>Definir benchmarks, datos autorizados y criterios de éxito por piloto.</li>
        </ul>
      </Section>
    </>
  );
}
