/** Synthetic exposure graph (Demo 7). All entities are fictitious. */
export type NodeKind = "portfolio" | "asset" | "venue" | "custodian" | "bank" | "currency";
export type GNode = { id: string; label: string; kind: NodeKind; x: number; y: number };
/** weight: USD m (from portfolio) or fraction 0–1 (pass-through). */
export type GEdge = { from: string; to: string; weight: number; evidence: string; date: string };

export const NODES: GNode[] = [
  { id: "P", label: "Cartera demo", kind: "portfolio", x: 60, y: 200 },
  { id: "A1", label: "BTC spot", kind: "asset", x: 220, y: 70 },
  { id: "A2", label: "USD/MXN fwd", kind: "asset", x: 220, y: 200 },
  { id: "A3", label: "Stablecoin X", kind: "asset", x: 220, y: 330 },
  { id: "V1", label: "Exchange Alfa", kind: "venue", x: 400, y: 70 },
  { id: "V2", label: "Banco Beta (contraparte)", kind: "bank", x: 400, y: 200 },
  { id: "C1", label: "Custodio Gamma", kind: "custodian", x: 400, y: 330 },
  { id: "B1", label: "Banco Delta", kind: "bank", x: 580, y: 130 },
  { id: "B2", label: "Banco Épsilon", kind: "bank", x: 580, y: 300 },
  { id: "USD", label: "USD", kind: "currency", x: 720, y: 210 },
];

export const EDGES: GEdge[] = [
  { from: "P", to: "A1", weight: 4.0, evidence: "Posición sintética", date: "2026-12-01" },
  { from: "P", to: "A2", weight: 6.0, evidence: "Contrato sintético", date: "2026-12-01" },
  { from: "P", to: "A3", weight: 3.0, evidence: "Saldo sintético", date: "2026-12-01" },
  { from: "A1", to: "V1", weight: 0.8, evidence: "80% en exchange", date: "2026-12-01" },
  { from: "A1", to: "C1", weight: 0.2, evidence: "20% en custodio", date: "2026-12-01" },
  { from: "A2", to: "V2", weight: 1.0, evidence: "Contraparte del forward", date: "2026-11-15" },
  { from: "A3", to: "C1", weight: 1.0, evidence: "Custodia de stablecoin", date: "2026-11-20" },
  { from: "V1", to: "B1", weight: 0.6, evidence: "Reservas fiat reportadas (sintético)", date: "2026-10-31" },
  { from: "C1", to: "B1", weight: 0.5, evidence: "Cuenta operativa (sintético)", date: "2026-10-31" },
  { from: "C1", to: "B2", weight: 0.5, evidence: "Cuenta operativa (sintético)", date: "2026-10-31" },
  { from: "V2", to: "USD", weight: 1.0, evidence: "Liquidación en USD", date: "2026-11-15" },
  { from: "B1", to: "USD", weight: 1.0, evidence: "Denominación", date: "2026-10-31" },
  { from: "B2", to: "USD", weight: 0.7, evidence: "Denominación parcial", date: "2026-10-31" },
];

/** Exposure (USD m) to each node: direct = first hop from root, indirect = via paths. */
export function exposures(root = "P", nodes = NODES, edges = EDGES) {
  const out = new Map<string, { direct: number; indirect: number }>();
  nodes.forEach((n) => out.set(n.id, { direct: 0, indirect: 0 }));
  const walk = (id: string, amount: number, depth: number, seen: Set<string>) => {
    for (const e of edges.filter((x) => x.from === id)) {
      if (seen.has(e.to)) continue; // guard against cycles
      const amt = depth === 0 ? e.weight : amount * e.weight;
      const rec = out.get(e.to)!;
      if (depth === 0) rec.direct += amt; else rec.indirect += amt;
      walk(e.to, amt, depth + 1, new Set([...seen, e.to]));
    }
  };
  walk(root, 0, 0, new Set([root]));
  return out;
}
