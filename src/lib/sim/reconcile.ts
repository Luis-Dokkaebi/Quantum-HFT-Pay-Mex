/**
 * Sheaf-inspired local-to-global reconciliation (Demo 6).
 * Local sections = each system's view; compatibility = agreement after unit
 * normalization; gluing = global value; obstruction = escalate to a person.
 */
export type SystemName = "ERP" | "PIM" | "OMS" | "WMS";
export type WeightUnit = "kg" | "g" | "lb";
export type LengthUnit = "cm" | "mm" | "in";
export type Observation = {
  system: SystemName; weight: number; weightUnit: WeightUnit;
  dims: [number, number, number]; dimUnit: LengthUnit; unitsPerCase: number; source: string; updated: string;
};

const W: Record<WeightUnit, number> = { kg: 1, g: 0.001, lb: 0.45359237 };
const L: Record<LengthUnit, number> = { cm: 1, mm: 0.1, in: 2.54 };
export const TOLERANCE = { weightRel: 0.01, dimAbsCm: 0.2 } as const;

export type Normalized = { system: SystemName; weightKg: number; dimsCm: [number, number, number]; unitsPerCase: number };
export function normalize(o: Observation): Normalized {
  const d = o.dims.map((x) => x * L[o.dimUnit]).sort((a, b) => b - a) as [number, number, number];
  return { system: o.system, weightKg: o.weight * W[o.weightUnit], dimsCm: d, unitsPerCase: o.unitsPerCase };
}

type Attr = "weightKg" | "dimsCm" | "unitsPerCase";
const agree = (a: Normalized, b: Normalized, attr: Attr): boolean => {
  if (attr === "weightKg") return Math.abs(a.weightKg - b.weightKg) <= TOLERANCE.weightRel * Math.max(a.weightKg, b.weightKg);
  if (attr === "dimsCm") return a.dimsCm.every((x, i) => Math.abs(x - b.dimsCm[i]) <= TOLERANCE.dimAbsCm);
  return a.unitsPerCase === b.unitsPerCase;
};

export type AttrVerdict =
  | { attr: Attr; kind: "glued"; value: string; support: SystemName[] }
  | { attr: Attr; kind: "proposed"; value: string; support: SystemName[]; dissent: SystemName[] }
  | { attr: Attr; kind: "obstruction"; clusters: SystemName[][] };

const fmt = (n: Normalized, attr: Attr) =>
  attr === "weightKg" ? `${n.weightKg.toFixed(3)} kg` : attr === "dimsCm" ? n.dimsCm.map((x) => x.toFixed(1)).join(" × ") + " cm" : `${n.unitsPerCase} u/caja`;

export function reconcileAttr(ns: Normalized[], attr: Attr): AttrVerdict {
  const clusters: Normalized[][] = [];
  for (const n of ns) {
    const c = clusters.find((cl) => cl.every((m) => agree(m, n, attr)));
    if (c) c.push(n); else clusters.push([n]);
  }
  clusters.sort((a, b) => b.length - a.length);
  const top = clusters[0];
  if (clusters.length === 1) return { attr, kind: "glued", value: fmt(top[0], attr), support: top.map((n) => n.system) };
  // Propose only with a strict super-majority (≥ 3 of 4); ties are obstructions.
  if (top.length >= Math.ceil((ns.length * 3) / 4) && top.length > clusters[1].length) {
    return { attr, kind: "proposed", value: fmt(top[0], attr), support: top.map((n) => n.system), dissent: clusters.slice(1).flat().map((n) => n.system) };
  }
  return { attr, kind: "obstruction", clusters: clusters.map((cl) => cl.map((n) => n.system)) };
}

export function reconcile(obs: Observation[]) {
  const ns = obs.map(normalize);
  const verdicts = (["weightKg", "dimsCm", "unitsPerCase"] as const).map((a) => reconcileAttr(ns, a));
  const escalate = verdicts.some((v) => v.kind === "obstruction");
  return { normalized: ns, verdicts, escalate };
}

const base = (system: SystemName, extra: Partial<Observation> = {}): Observation => ({
  system, weight: 1.25, weightUnit: "kg", dims: [30, 20, 12], dimUnit: "cm", unitsPerCase: 12, source: `${system}/sku/MX-88217`, updated: "2026-11-30", ...extra,
});

export const SKU_CASES: Record<"units" | "typo" | "conflict", { es: string; en: string; obs: Observation[] }> = {
  units: { es: "Solo diferencias de unidad", en: "Unit differences only", obs: [base("ERP"), base("PIM", { weight: 1250, weightUnit: "g" }), base("OMS", { weight: 2.7558, weightUnit: "lb" }), base("WMS", { dims: [300, 200, 120], dimUnit: "mm" })] },
  typo: { es: "Un sistema con error", en: "One system wrong", obs: [base("ERP"), base("PIM"), base("OMS", { weight: 12.5 }), base("WMS", { dims: [120, 200, 300], dimUnit: "mm" })] },
  conflict: { es: "Conflicto sin mayoría", en: "Conflict without majority", obs: [base("ERP", { unitsPerCase: 12 }), base("PIM", { unitsPerCase: 24 }), base("OMS", { unitsPerCase: 24 }), base("WMS", { unitsPerCase: 12, weight: 1.6 })] },
};
