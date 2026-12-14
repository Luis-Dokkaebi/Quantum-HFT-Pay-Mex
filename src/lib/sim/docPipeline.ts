/** Document → decision pipeline (Demo 1). Synthetic invoices only. */
export const DOC_STEPS = [
  { es: "Documento", en: "Document" }, { es: "OCR", en: "OCR" }, { es: "Extracción", en: "Extraction" }, { es: "Grafo", en: "Graph" },
  { es: "Agentes", en: "Agents" }, { es: "Validación", en: "Validation" }, { es: "Excepciones", en: "Exceptions" }, { es: "Resultado", en: "Result" }, { es: "Auditoría", en: "Audit" },
] as const;

export const SUPPLIER_MASTER = ["Shenzhen Demo Components Co.", "Proveedora Sintética del Bajío"];

export const DOCS = {
  clean: `FACTURA PROFORMA No. PF-2026-0418\nProveedor: Shenzhen Demo Components Co.\nRFC/Tax ID: XEXX010101000\nFecha: 2026-11-28\nMoneda: USD\n1) Conector USB-C  cant 2000  p.u. 1.10  importe 2200.00\n2) Carcasa ABS      cant 2000  p.u. 0.85  importe 1700.00\nSubtotal: 3900.00\nIVA 16%: 624.00\nTotal: 4524.00`,
  mismatch: `FACTURA PROFORMA No. PF-2026-0419\nProveedor: Shenzhen Demo Components Co.\nRFC/Tax ID: XEXX010101000\nFecha: 2026-11-29\nMoneda: USD\n1) Conector USB-C  cant 2000  p.u. 1.10  importe 2200.00\n2) Carcasa ABS      cant 2000  p.u. 0.85  importe 1700.00\nSubtotal: 3900.00\nIVA 16%: 624.00\nTotal: 4824.00`,
  unknown: `FACTURA PROFORMA No. PF-2026-0420\nProveedor: Global Unverified Trading Ltd.\nRFC/Tax ID: XEXX01010\nFecha: 2026-13-02\nMoneda: USD\n1) Batería 18650   cant 500  p.u. 2.40  importe 1200.00\nSubtotal: 1200.00\nIVA 16%: 192.00\nTotal: 1392.00`,
} as const;
export type DocKey = keyof typeof DOCS;

export type Extracted = {
  folio?: string; supplier?: string; taxId?: string; date?: string; currency?: string;
  lines: { desc: string; qty: number; unit: number; amount: number }[];
  subtotal?: number; iva?: number; total?: number;
};

const grab = (text: string, re: RegExp) => text.match(re)?.[1]?.trim();
const num = (s?: string) => (s === undefined ? undefined : Number(s));

export function extract(text: string): Extracted {
  const lines = [...text.matchAll(/^\d+\)\s+(.+?)\s+cant\s+(\d+)\s+p\.u\.\s+([\d.]+)\s+importe\s+([\d.]+)$/gm)].map((m) => ({
    desc: m[1].trim(), qty: Number(m[2]), unit: Number(m[3]), amount: Number(m[4]),
  }));
  return {
    folio: grab(text, /No\.\s*(\S+)/), supplier: grab(text, /Proveedor:\s*(.+)/), taxId: grab(text, /Tax ID:\s*(\S+)/),
    date: grab(text, /Fecha:\s*(\S+)/), currency: grab(text, /Moneda:\s*(\S+)/), lines,
    subtotal: num(grab(text, /Subtotal:\s*([\d.]+)/)), iva: num(grab(text, /IVA 16%:\s*([\d.]+)/)), total: num(grab(text, /Total:\s*([\d.]+)/)),
  };
}

const near = (a: number, b: number) => Math.abs(a - b) < 0.005;
const validDate = (s?: string) => !!s && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s + "T00:00:00Z")) && new Date(s + "T00:00:00Z").toISOString().startsWith(s);

export type Check = { id: string; es: string; en: string; ok: boolean };
export function validate(x: Extracted): Check[] {
  const lineSum = x.lines.reduce((a, l) => a + l.amount, 0);
  return [
    { id: "lines", es: "Importe de cada línea = cantidad × precio", en: "Each line amount = qty × price", ok: x.lines.length > 0 && x.lines.every((l) => near(l.qty * l.unit, l.amount)) },
    { id: "subtotal", es: "Suma de líneas = subtotal", en: "Sum of lines = subtotal", ok: x.subtotal !== undefined && near(lineSum, x.subtotal) },
    { id: "iva", es: "IVA = 16% del subtotal", en: "VAT = 16% of subtotal", ok: x.subtotal !== undefined && x.iva !== undefined && near(x.subtotal * 0.16, x.iva) },
    { id: "total", es: "Total = subtotal + IVA", en: "Total = subtotal + VAT", ok: x.subtotal !== undefined && x.iva !== undefined && x.total !== undefined && near(x.subtotal + x.iva, x.total) },
    { id: "taxid", es: "Formato de identificación fiscal (13 caracteres)", en: "Tax ID format (13 chars)", ok: !!x.taxId && /^[A-Z&Ñ]{3,4}\d{6}[A-Z0-9]{3}$/.test(x.taxId) },
    { id: "date", es: "Fecha válida", en: "Valid date", ok: validDate(x.date) },
    { id: "supplier", es: "Proveedor en catálogo maestro", en: "Supplier in master catalog", ok: !!x.supplier && SUPPLIER_MASTER.includes(x.supplier) },
    { id: "currency", es: "Moneda reconocida", en: "Known currency", ok: !!x.currency && ["USD", "MXN", "CNY", "EUR"].includes(x.currency) },
  ];
}

/** FNV-1a 32-bit, used to chain synthetic audit entries (not a cryptographic proof). */
export function fnv1a(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0");
}

export function auditChain(events: string[]): { event: string; hash: string; prev: string }[] {
  let prev = "00000000";
  return events.map((event) => { const hash = fnv1a(prev + "|" + event); const row = { event, hash, prev }; prev = hash; return row; });
}

export function runDoc(key: DocKey) {
  const text = DOCS[key];
  const x = extract(text);
  const checks = validate(x);
  const failed = checks.filter((c) => !c.ok);
  const decision = failed.length === 0 ? "auto_ok" : "human_review";
  const audit = auditChain([
    `ingest ${x.folio ?? "?"}`, `extract fields=${Object.keys(x).length} lines=${x.lines.length}`,
    ...checks.map((c) => `check ${c.id}=${c.ok ? "ok" : "fail"}`), `decision ${decision}`,
  ]);
  return { text, extracted: x, checks, failed, decision, audit };
}
