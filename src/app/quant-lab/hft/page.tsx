import type { Metadata } from "next";
import { PageHero, Section } from "@/components/PageHero";
import { T } from "@/components/T";
import { Status } from "@/components/Status";
import { ArchDiagram } from "@/components/ArchDiagram";
import { OrderBookDemo } from "@/components/demos/OrderBookDemo";
import { BENCHMARK } from "@/content/benchmark";

export const metadata: Metadata = { title: "HFT Replay & Paper Trading" };

const REQS: [string, string][] = [
  ["Separación de investigación, simulación y producción", "Separation of research, simulation and production"],
  ["Reproducción determinista de eventos", "Deterministic event replay"], ["Relojes sincronizados y monitoreados", "Synchronized, monitored clocks"],
  ["Secuencias y detección de mensajes perdidos", "Sequencing and dropped-message detection"], ["Idempotencia y deduplicación", "Idempotency and deduplication"],
  ["Estado consistente del libro", "Consistent book state"], ["Backpressure y control de saturación", "Backpressure and saturation control"],
  ["Manejo de desconexiones", "Disconnect handling"], ["Límites de exposición", "Exposure limits"], ["Kill switch independiente", "Independent kill switch"],
  ["Registro de decisiones", "Decision log"], ["Recuperación ante fallos", "Failure recovery"], ["Pruebas de caos", "Chaos testing"], ["Benchmark de extremo a extremo", "End-to-end benchmark"],
];

export default function Page() {
  const b = BENCHMARK;
  return (
    <>
      <PageHero crumbs={[{ href: "/quant-lab", label: "Quant Lab" }, { href: "/quant-lab/market-microstructure", label: "Microstructure Lab" }]}
        eyebrow={<Status s="demo" />} title={<T es="HFT: replay y paper trading" en="HFT: replay and paper trading" />}
        lead={<T es="Primero investigación, replay y paper trading. No se fija una meta de microsegundos sin conocer hardware, venue, distancia, feed, protocolo y entorno: primero se mide y se publican percentiles con metodología." en="Research, replay and paper trading first. No microsecond target is set without knowing hardware, venue, distance, feed, protocol and environment: measure first, then publish percentiles with methodology." />} />
      <Section labelledBy="replay">
        <h2 id="replay"><T es="Replay de libro de órdenes sintético" en="Synthetic order-book replay" /></h2>
        <OrderBookDemo />
      </Section>
      <Section variant="alt" labelledBy="arch">
        <div className="split-2">
          <div>
            <h2 id="arch"><T es="Fronteras del sistema" en="System boundaries" /></h2>
            <p><T es="Ningún agente de lenguaje natural puede saltarse el Risk Engine ni el Execution Gateway. En el núcleo Rust esto se impone por tipos: el gateway solo acepta un ApprovedOrder, que únicamente el Pre-Trade Risk Gate puede construir." en="No natural-language agent can bypass the Risk Engine or the Execution Gateway. In the Rust core this is enforced by types: the gateway only accepts an ApprovedOrder, which only the Pre-Trade Risk Gate can construct." /></p>
            <h3><T es="Requisitos" en="Requirements" /></h3>
            <ul className="checks">{REQS.map(([es, en]) => <li key={es}><T es={es} en={en} /></li>)}</ul>
          </div>
          <ArchDiagram />
        </div>
      </Section>
      <Section labelledBy="bench">
        <div className="card-top"><h2 id="bench" className="mb0"><T es="Benchmark medido del motor C++" en="Measured C++ engine benchmark" /></h2><Status s="proto" /></div>
        <p className="muted">{b.scope}</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Run</th><th className="num">p50 ns</th><th className="num">p95 ns</th><th className="num">p99 ns</th><th className="num">p99.9 ns</th><th className="num">max ns</th><th className="num">events/s</th></tr></thead>
            <tbody>{b.runs.map((r, i) => (
              <tr key={i}><td>{i + 1}</td><td className="num">{r.p50}</td><td className="num">{r.p95}</td><td className="num">{r.p99}</td><td className="num">{r.p999}</td><td className="num">{r.max.toLocaleString("es-MX")}</td><td className="num">{r.eps.toLocaleString("es-MX")}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <p className="mt1"><small>{b.date} · {b.host} · {b.compiler} · {b.events.toLocaleString("es-MX")} <T es="eventos sintéticos" en="synthetic events" /> · fingerprint <code>{b.fingerprint}</code> <T es="(idéntico entre corridas: replay determinista). El máximo refleja interrupciones del host compartido; por eso se publica la distribución, no un promedio." en="(identical across runs: deterministic replay). The max reflects shared-host interruptions; that is why the distribution is published, not an average." /></small></p>
      </Section>
    </>
  );
}
