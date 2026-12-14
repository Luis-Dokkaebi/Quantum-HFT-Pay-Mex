/**
 * Etiquetas de veracidad (regla del Master Prompt V2).
 * Toda pieza de contenido debe llevar exactamente una.
 */
export type StatusKey = "real" | "proto" | "demo" | "dev" | "pilot" | "vision";

export const STATUS: Record<StatusKey, { es: string; en: string; cls: string; desc: { es: string; en: string } }> = {
  real: { es: "Real verificado", en: "Verified", cls: "st-real", desc: { es: "Existe y puede inspeccionarse con evidencia.", en: "Exists and can be inspected with evidence." } },
  proto: { es: "Prototipo", en: "Prototype", cls: "st-proto", desc: { es: "Código funcional en este repositorio; no productivo.", en: "Working code in this repository; not production." } },
  demo: { es: "Demo", en: "Demo", cls: "st-demo", desc: { es: "Simulación con datos sintéticos.", en: "Simulation with synthetic data." } },
  dev: { es: "En desarrollo", en: "In development", cls: "st-dev", desc: { es: "Diseño o construcción en curso; sin evidencia operativa publicada.", en: "Design or build in progress; no published operating evidence." } },
  pilot: { es: "Piloto propuesto", en: "Proposed pilot", cls: "st-pilot", desc: { es: "Propuesto para validar con cliente o socio; no iniciado.", en: "Proposed for validation with a client or partner; not started." } },
  vision: { es: "Visión", en: "Vision", cls: "st-vision", desc: { es: "Concepto o hipótesis; sin construcción.", en: "Concept or hypothesis; not built." } },
};

export const STATUS_ORDER: StatusKey[] = ["real", "proto", "demo", "dev", "pilot", "vision"];
