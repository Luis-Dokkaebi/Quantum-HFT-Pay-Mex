import { STATUS, STATUS_ORDER } from "@/content/status";
import { Status } from "./Status";
import { T } from "./T";

export function StatusLegend() {
  return (
    <ul className="clean grid" style={{ gap: "0.5rem" }}>
      {STATUS_ORDER.map((k) => (
        <li key={k} style={{ display: "flex", gap: "0.6rem", alignItems: "baseline", flexWrap: "wrap" }}>
          <Status s={k} />
          <small><T es={STATUS[k].desc.es} en={STATUS[k].desc.en} /></small>
        </li>
      ))}
    </ul>
  );
}
