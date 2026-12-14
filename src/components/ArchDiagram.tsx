import { T } from "./T";

/** HFT system boundaries (Master Prompt V2, §13). Color stripe = language. */
export function ArchDiagram() {
  const N = ({ c, t, s }: { c?: string; t: string; s?: React.ReactNode }) => (
    <div className={`node ${c ?? ""}`}>{t}{s && <small>{s}</small>}</div>
  );
  const D = () => <div className="down" aria-hidden="true">↓</div>;
  return (
    <figure className="card" style={{ margin: 0 }}>
      <div className="legend" style={{ marginBottom: "0.8rem" }}>
        <span><i style={{ background: "#2a6db0" }} />C++</span>
        <span><i style={{ background: "#c05a2c" }} />Rust</span>
        <span><i style={{ background: "#e8c547" }} /><T es="Rust/C++ según benchmark" en="Rust/C++ by benchmark" /></span>
        <span><i style={{ background: "#fff", border: "2px solid #b4373a" }} /><T es="Compuerta de riesgo" en="Risk gate" /></span>
      </div>
      <div className="arch" role="img" aria-label="Arquitectura HFT por capas: datos de venue, gateway C++, normalizador, libro de órdenes, señales y contexto semántico, riesgo, sandbox, compuerta pre-trade, gateway de ejecución, adaptador de venue.">
        <N t="Exchange / Venue Data" s={<T es="Feeds autorizados" en="Authorized feeds" />} /><D />
        <N c="cpp" t="Market Data Gateway — C++" /><D />
        <N c="cpp" t="Normalizer + Clock + Sequence Validation" /><D />
        <N c="cpp" t="Order Book Builder — C++" /><D />
        <N t="Feature Stream" /><D />
        <div className="split">
          <N c="mixed" t="Quant Signal Service" s="Rust/C++" />
          <N c="rust" t="Semantic Context — Rust" />
          <N c="rust" t="Portfolio & Position State" />
          <N c="rust" t="Event / News / Regulatory Graph" />
        </div>
        <D />
        <N c="mixed gate" t="Risk Engine" s={<T es="C++ o Rust según benchmark" en="C++ or Rust by benchmark" />} /><D />
        <N t="Strategy Sandbox / Paper Trading" /><D />
        <N c="rust gate" t="Pre-Trade Risk Gate" s={<T es="Ningún agente LLM puede saltarlo" en="No LLM agent can bypass it" />} /><D />
        <N c="mixed gate" t="Execution Gateway" s={<T es="Deshabilitado: solo paper trading" en="Disabled: paper trading only" />} /><D />
        <N t="Venue Adapter" s={<T es="No conectado" en="Not connected" />} />
        <div className="lateral">
          <N t="Audit Ledger" /><N t="Metrics" /><N t="Replay" /><N t="Research Lake / ROOT" /><N t="Human Console" /><N t="Kill switch" s={<T es="independiente" en="independent" />} />
        </div>
      </div>
    </figure>
  );
}
