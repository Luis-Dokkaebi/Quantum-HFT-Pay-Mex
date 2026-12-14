import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { Status } from "@/components/Status";
import type { StatusKey } from "@/content/status";

export const metadata: Metadata = { title: "Market Microstructure & Execution Lab" };

const MODULES: { k: string; t: string; s: StatusKey; items: string }[] = [
  { k: "A", t: "Market Data Gateway", s: "proto", items: "Ingesta de feeds autorizados · normalización · mensajes perdidos o fuera de secuencia · sincronización de relojes · validación de timestamps · reconstrucción del libro · calidad de feed." },
  { k: "B", t: "Limit Order Book Engine", s: "proto", items: "Bid/ask · profundidad por nivel · spread · imbalance · microprice · eventos de adición, cancelación y ejecución · reconstrucción reproducible." },
  { k: "C", t: "Market Microstructure Analytics", s: "demo", items: "Spread efectivo y cotizado · profundidad · resiliencia · order flow imbalance · impacto · adverse selection · fill probability · queue position cuando los datos lo permitan · volatilidad intradía · anomalías." },
  { k: "D", t: "Execution Algorithms (investigación)", s: "demo", items: "TWAP · VWAP · POV · implementation shortfall · adaptativos con límites · fragmentación por liquidez y participación máxima · comparación de venues · costos explícitos e implícitos." },
  { k: "E", t: "Market Making (laboratorio)", s: "vision", items: "Cotizaciones simuladas · inventario y skew · adverse selection · límites de inventario · spread y rebates con datos · escenarios de volatilidad · kill switch y límites de pérdida. Sin cotizaciones reales." },
  { k: "F", t: "Cross-Venue & Digital Asset Execution", s: "vision", items: "Profundidad y costos · contraparte · settlement · custodia · red · latencia y disponibilidad · MEV donde corresponda (protección parcial, nunca “anti-MEV absoluto”)." },
  { k: "G", t: "HFT Risk Controls", s: "proto", items: "Pre-trade limits · fat-finger · price collars · max order size · max participation · position limits · crédito y exposición · órdenes duplicadas · datos stale · desconexión · cancel-on-disconnect si el venue lo soporta · kill switch independiente · pérdida diaria · rate limits · alertas · reconciliación post-trade." },
  { k: "H", t: "Replay & Simulation", s: "proto", items: "Replay determinista · simulador de latencia · modelos de colas con supuestos explícitos · fills parciales · slippage e impacto · costos · fallos de conectividad · cambios de régimen · stress · benchmark." },
  { k: "I", t: "Métricas de evaluación", s: "demo", items: "p50/p95/p99/p99.9 · jitter · throughput · mensajes perdidos · recuperación · fill ratio · implementation shortfall · slippage · impacto · PnL bruto/neto en simulación · drawdown · inventario · adverse selection · costo de infraestructura." },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ href: "/quant-lab", label: "Quant Lab" }]} eyebrow={<T es="Vertical del Quant Lab" en="Quant Lab vertical" />}
        title="Kiilonova Market Microstructure & Execution Lab"
        lead={<T es="Herramientas institucionales de análisis de microestructura, simulación y ejecución controlada. Primer producto: laboratorio de investigación y paper trading." en="Institutional tools for microstructure analysis, simulation and controlled execution. First product: a research and paper-trading lab." />} />
      <Section>
        <div className="notice risk"><T es="La ejecución real solo se habilita después de validación, autorización, contratos, controles y revisión legal. HFT exige datos, conectividad, infraestructura, permisos, acuerdos de mercado, capital y supervisión especializados." en="Real execution is enabled only after validation, authorization, contracts, controls and legal review. HFT requires specialized data, connectivity, infrastructure, permissions, market agreements, capital and supervision." /></div>
        <p className="muted"><T es="Descripción de módulos en español; versión en inglés pendiente." en="Module descriptions in Spanish; English version pending." /></p>
        <div className="grid g3">
          {MODULES.map((m) => (
            <div key={m.k} className="card">
              <div className="card-top"><span className="tag">{m.k}</span><Status s={m.s} /></div>
              <h3>{m.t}</h3>
              <p className="muted" style={{ fontSize: "0.92rem" }}>{m.items}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section variant="alt" labelledBy="never">
        <h2 id="never"><T es="Lo que este laboratorio nunca hará" en="What this lab will never do" /></h2>
        <ul className="checks">
          <li><T es="Manipulación, spoofing, layering, wash trading, quote stuffing, evasión de controles o cualquier abuso de mercado." en="Manipulation, spoofing, layering, wash trading, quote stuffing, control evasion or any market abuse." /></li>
          <li><T es="Estrategias para explotar información privilegiada." en="Strategies to exploit inside information." /></li>
          <li><T es="Prometer rentabilidad por latencia o presentar backtests como resultados reales." en="Promise profitability from latency or present backtests as real results." /></li>
          <li><T es="Conectarse a un mercado real desde una demo." en="Connect to a real market from a demo." /></li>
        </ul>
        <div className="btn-row"><Link className="btn btn-primary" href="/quant-lab/hft"><T es="Abrir replay HFT" en="Open HFT replay" /></Link></div>
      </Section>
    </>
  );
}
