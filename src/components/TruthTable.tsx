import { TRUTH } from "@/content/truth";
import { Status } from "./Status";
import { T } from "./T";

export function TruthTable() {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th><T es="Elemento" en="Item" /></th><th><T es="Estado" en="Status" /></th><th><T es="Qué significa" en="What it means" /></th></tr></thead>
        <tbody>
          {TRUTH.map((r) => (
            <tr key={r.item.es}>
              <td><T es={r.item.es} en={r.item.en} /></td>
              <td><Status s={r.status} /></td>
              <td><T es={r.note.es} en={r.note.en} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
