import { SIM_NOTICE } from "@/content/legal";

export function SimNotice() {
  return (
    <p className="notice sim" role="note">
      <strong className="i-es">DEMO · </strong><strong className="i-en">DEMO · </strong>
      <span className="i-es">{SIM_NOTICE.es}</span><span className="i-en">{SIM_NOTICE.en}</span>
    </p>
  );
}

export function L({ es, en }: { es: string; en: string }) {
  return <><span className="i-es">{es}</span><span className="i-en">{en}</span></>;
}

export function Metric({ v, es, en }: { v: string; es: string; en: string }) {
  return <div className="metric"><div className="v">{v}</div><div className="l"><L es={es} en={en} /></div></div>;
}

export const fmt = (n: number, d = 2) => (Number.isFinite(n) ? n.toLocaleString("es-MX", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—");
export const mxn = (n: number) => (Number.isFinite(n) ? n.toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }) : "—");
