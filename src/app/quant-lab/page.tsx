import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { Status } from "@/components/Status";

export const metadata: Metadata = { title: "Quant Lab" };

const DIAG = [
  { es: "Alpha decay y cambios de régimen", en: "Alpha decay and regime change", d: { es: "Los modelos pueden degradarse cuando cambian volatilidad, liquidez, correlaciones, participantes o microestructura.", en: "Models can degrade as volatility, liquidity, correlations, participants or microstructure change." } },
  { es: "Datos heterogéneos", en: "Heterogeneous data", d: { es: "Los motores numéricos pueden necesitar contexto de noticias, documentos regulatorios, reportes, eventos macro y datos on-chain autorizados.", en: "Numerical engines may need context from news, regulatory documents, reports, macro events and authorized on-chain data." } },
  { es: "Ejecución", en: "Execution", d: { es: "Slippage, impacto de mercado, latencia, liquidez fragmentada, riesgo de contraparte y MEV pueden erosionar resultados teóricos.", en: "Slippage, market impact, latency, fragmented liquidity, counterparty risk and MEV can erode theoretical results." } },
  { es: "Gobernanza", en: "Governance", d: { es: "Trazabilidad de datos, parámetros, versiones, aprobaciones, límites, decisiones y resultados.", en: "Traceability of data, parameters, versions, approvals, limits, decisions and results." } },
  { es: "Infraestructura heredada", en: "Legacy infrastructure", d: { es: "Conectar riesgo, contabilidad, bancos, custodios, exchanges y proveedores de datos puede ser costoso y complejo.", en: "Connecting risk, accounting, banks, custodians, exchanges and data vendors can be costly and complex." } },
];

const AREAS = [
  { href: "/quant-lab/mathematical-foundations", t: "Mathematical Foundations", s: "dev" as const, d: { es: "18 ramas ligadas a hipótesis, dato, metodología, métrica y caso de uso.", en: "18 branches tied to hypothesis, data, method, metric and use case." } },
  { href: "/quant-lab/market-microstructure", t: "Market Microstructure & Execution Lab", s: "proto" as const, d: { es: "Módulos A–I: gateway, libro, analítica, algoritmos, market making de laboratorio, controles.", en: "Modules A–I: gateway, book, analytics, algorithms, lab market making, controls." } },
  { href: "/quant-lab/hft", t: "HFT Replay & Paper Trading", s: "demo" as const, d: { es: "Replay determinista de libro sintético con Pre-Trade Risk Gate.", en: "Deterministic replay of a synthetic book with Pre-Trade Risk Gate." } },
  { href: "/demo#research", t: "Quant Research OS", s: "demo" as const, d: { es: "Pipeline que bloquea leakage y sobreajuste antes de aprobación.", en: "Pipeline that blocks leakage and overfitting before approval." } },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Quant Lab" title={<T es="Investigación y validación cuantitativa" en="Quantitative research and validation" />}
        lead={<T es="Conectar contexto semántico con sistemas cuantitativos y convertir cada decisión en un objeto trazable, validable y auditable." en="Connect semantic context with quantitative systems and turn every decision into a traceable, verifiable and auditable object." />} />
      <Section>
        <div className="grid g2">
          {AREAS.map((a) => (
            <Link key={a.href} href={a.href} className="card link">
              <div className="card-top"><h3 className="mb0">{a.t}</h3><Status s={a.s} /></div>
              <p className="muted"><T es={a.d.es} en={a.d.en} /></p>
            </Link>
          ))}
        </div>
      </Section>
      <Section variant="alt" labelledBy="diag">
        <h2 id="diag"><T es="Diagnóstico sectorial para fondos cuantitativos" en="Sector diagnosis for quantitative funds" /></h2>
        <p className="muted"><T es="Cinco áreas habituales de investigación en el sector. Son hipótesis a validar; no se atribuyen a ningún fondo en particular." en="Five common research areas in the industry. They are hypotheses to validate; none is attributed to any particular fund." /></p>
        <div className="grid g3">
          {DIAG.map((x, i) => (
            <div key={x.es} className="card"><span className="eyebrow">{i + 1}</span><h3><T es={x.es} en={x.en} /></h3><p className="muted"><T es={x.d.es} en={x.d.en} /></p></div>
          ))}
        </div>
      </Section>
      <Section labelledBy="metrics">
        <h2 id="metrics"><T es="Métricas que publicaremos — siempre con metodología" en="Metrics we will publish — always with methodology" /></h2>
        <p><T es="Sharpe, Sortino, drawdown, volatilidad, Expected Shortfall, turnover, slippage, implementation shortfall, exposición y concentración. Cada cifra indicará fuente, periodo, metodología, costos, benchmark y si es real o simulada. Hoy no existen resultados reales publicados." en="Sharpe, Sortino, drawdown, volatility, Expected Shortfall, turnover, slippage, implementation shortfall, exposure and concentration. Each figure will state source, period, method, costs, benchmark and whether real or simulated. No real results are published today." /></p>
      </Section>
    </>
  );
}
