import { STATUS, type StatusKey } from "@/content/status";
import { T } from "./T";

export function Status({ s }: { s: StatusKey }) {
  const meta = STATUS[s];
  return (
    <span className={`badge ${meta.cls}`} title={meta.desc.es}>
      <T es={meta.es} en={meta.en} />
    </span>
  );
}
