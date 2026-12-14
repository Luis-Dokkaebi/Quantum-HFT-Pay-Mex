import type { StatusKey } from "./status";

type Bi = { es: string; en: string };
export type Product = {
  slug: string; letter: string; name: string; status: StatusKey;
  tagline: Bi; problem: Bi; customer: Bi; how: Bi[]; monetization: Bi;
  kpis: Bi[]; agents: string[]; regulatory: Bi; demo?: { href: string; label: Bi };
};

export const PRODUCTS: Product[] = [
  {
    slug: "commerce", letter: "A", name: "Pay Mex Commerce", status: "dev",
    tagline: { es: "Tendencias, sourcing, proveedores, cotizaciones, costo aterrizado, pedidos y coordinación de importación.", en: "Trends, sourcing, suppliers, quotes, landed cost, orders and import coordination." },
    problem: { es: "Las PyMEs importadoras comparan proveedores y costos con hojas de cálculo dispersas; el costo aterrizado real se conoce tarde.", en: "SME importers compare suppliers and costs in scattered spreadsheets; true landed cost is known too late." },
    customer: { es: "Importadores PyME y comercializadoras México–Asia.", en: "SME importers and Mexico–Asia trading companies." },
    how: [
      { es: "Kiilonova extrae datos de cotizaciones, fichas técnicas y facturas proforma.", en: "Kiilonova extracts data from quotes, spec sheets and proforma invoices." },
      { es: "Se normalizan unidades, MOQ, incoterms y monedas con tipos explícitos.", en: "Units, MOQ, incoterms and currencies are normalized with explicit types." },
      { es: "Se calcula costo aterrizado por escenario (FX, flete, retraso) con supuestos visibles.", en: "Landed cost is computed per scenario (FX, freight, delay) with visible assumptions." },
      { es: "Una persona aprueba proveedor y pedido; el sistema registra evidencia.", en: "A person approves supplier and order; the system records evidence." },
    ],
    monetization: { es: "SaaS por usuario y tarifa por operación coordinada (por validar).", en: "Per-seat SaaS and per coordinated operation fee (to be validated)." },
    kpis: [{ es: "Error costo estimado vs real", en: "Estimated vs actual cost error" }, { es: "Tiempo de cotización", en: "Quote turnaround" }, { es: "Excepciones documentales", en: "Document exceptions" }],
    agents: ["Data Ingestion", "Entity Resolution", "FX Exposure", "Audit"],
    regulatory: { es: "Comercio exterior y aduanas: la clasificación arancelaria definitiva corresponde a agente aduanal autorizado.", en: "Foreign trade and customs: final tariff classification belongs to a licensed customs broker." },
    demo: { href: "/demo#importacion", label: { es: "Demo: importación Asia → México", en: "Demo: Asia → Mexico import" } },
  },
  {
    slug: "safe", letter: "B", name: "Pay Mex Safe", status: "vision",
    tagline: { es: "Análisis de exposición: proveedor, mercancía, ruta, tipo de cambio y retrasos, coordinado con aseguradoras autorizadas.", en: "Exposure analysis: supplier, goods, route, FX and delays, coordinated with authorized insurers." },
    problem: { es: "El importador no ve en un solo lugar cuánto puede perder por proveedor, ruta, retraso o divisa.", en: "Importers cannot see in one place how much they can lose by supplier, route, delay or currency." },
    customer: { es: "Importadores y exportadores; intermediarios y aseguradoras autorizadas como socios.", en: "Importers and exporters; authorized brokers and insurers as partners." },
    how: [
      { es: "Mapa de exposición por operación con fuentes y fecha.", en: "Per-shipment exposure map with sources and dates." },
      { es: "Escenarios de frecuencia-severidad ilustrativos.", en: "Illustrative frequency-severity scenarios." },
      { es: "Expediente para que una aseguradora autorizada cotice y decida.", en: "File for an authorized insurer to quote and decide." },
    ],
    monetization: { es: "Licencia B2B de analítica y servicios de análisis (por validar).", en: "B2B analytics license and analysis services (to be validated)." },
    kpis: [{ es: "Calibración esperado vs observado", en: "Expected vs observed calibration" }, { es: "Calidad de datos", en: "Data quality" }],
    agents: ["Counterparty Risk", "FX Exposure", "Data Quality", "Compliance"],
    regulatory: { es: "Pay Mex no es aseguradora: no emite pólizas ni asume riesgo. Seguros y distribución requieren autorización.", en: "Pay Mex is not an insurer: it does not issue policies or take risk. Insurance and distribution require authorization." },
  },
  {
    slug: "financial-infrastructure", letter: "C", name: "Pay Mex Financial Infrastructure", status: "vision",
    tagline: { es: "Conciliación, tesorería, seguimiento de pagos, análisis de flujos y conectividad con proveedores autorizados.", en: "Reconciliation, treasury, payment tracking, flow analysis and connectivity with authorized providers." },
    problem: { es: "Conciliar bancos, CFDI y pagos parciales consume días y deja excepciones sin dueño.", en: "Reconciling banks, CFDI invoices and partial payments takes days and leaves ownerless exceptions." },
    customer: { es: "Tesorerías de PyMEs y corporativos medianos.", en: "SME and mid-market treasuries." },
    how: [
      { es: "Lectura consentida de movimientos vía proveedores autorizados.", en: "Consented reading of transactions via authorized providers." },
      { es: "Conciliación semántica con evidencia y cola de excepciones.", en: "Semantic reconciliation with evidence and an exception queue." },
      { es: "Previsión de caja con escenarios.", en: "Cash forecasting with scenarios." },
    ],
    monetization: { es: "SaaS y tarifa por documento conciliado (por validar).", en: "SaaS and per-reconciled-document fee (to be validated)." },
    kpis: [{ es: "% conciliado", en: "% reconciled" }, { es: "Tiempo de cierre", en: "Close time" }, { es: "Excepciones", en: "Exceptions" }],
    agents: ["Data Ingestion", "Entity Resolution", "Audit", "Supervisor"],
    regulatory: { es: "Pay Mex no es banco, transmisor de dinero ni custodio. Movimientos de fondos solo vía entidades autorizadas.", en: "Pay Mex is not a bank, money transmitter or custodian. Fund movements only via authorized entities." },
  },
  {
    slug: "solution", letter: "D", name: "Pay Mex Solution", status: "dev",
    tagline: { es: "Digitalización de PyMEs, integración de sistemas, automatización y gobernanza de datos.", en: "SME digitization, systems integration, automation and data governance." },
    problem: { es: "ERP, PIM, OMS y WMS describen el mismo producto con atributos distintos; nadie sabe cuál es correcto.", en: "ERP, PIM, OMS and WMS describe the same product differently; nobody knows which is right." },
    customer: { es: "PyMEs y medianas empresas con sistemas heredados.", en: "SMEs and mid-market firms with legacy systems." },
    how: [
      { es: "Conectores a ERP, CRM, PIM, OMS, WMS, SQL y APIs.", en: "Connectors to ERP, CRM, PIM, OMS, WMS, SQL and APIs." },
      { es: "Reconciliación local-global (inspirada en teoría de haces) con conflictos visibles.", en: "Local-to-global reconciliation (sheaf-inspired) with visible conflicts." },
      { es: "Escalamiento humano cuando no existe reconciliación consistente.", en: "Human escalation when no consistent reconciliation exists." },
    ],
    monetization: { es: "Proyectos de integración + SaaS de gobernanza (por validar).", en: "Integration projects + governance SaaS (to be validated)." },
    kpis: [{ es: "Discrepancias detectadas", en: "Discrepancies detected" }, { es: "Campos con evidencia", en: "Fields with evidence" }, { es: "Falsos positivos", en: "False positives" }],
    agents: ["Data Quality", "Entity Resolution", "Semantic Context", "Supervisor"],
    regulatory: { es: "Protección de datos personales y contratos de tratamiento.", en: "Personal data protection and processing agreements." },
    demo: { href: "/demo#gobernanza", label: { es: "Demo: gobernanza de datos", en: "Demo: data governance" } },
  },
  {
    slug: "trade", letter: "F", name: "Pay Mex Trade / Dynamic", status: "pilot",
    tagline: { es: "Expediente comercial, documental, logístico y aduanero; alertas, simulación y seguimiento.", en: "Commercial, document, logistics and customs file; alerts, simulation and tracking." },
    problem: { es: "Documentos, fechas y costos de una importación viven en correos; los retrasos se detectan tarde.", en: "Import documents, dates and costs live in email; delays are detected late." },
    customer: { es: "Importadores, agentes de carga y comercializadoras.", en: "Importers, freight forwarders and traders." },
    how: [
      { es: "Expediente único con versión y procedencia de cada documento.", en: "Single file with version and provenance of every document." },
      { es: "Monte Carlo de costo aterrizado y retrasos.", en: "Monte Carlo of landed cost and delays." },
      { es: "Alertas con evidencia y responsable.", en: "Alerts with evidence and owner." },
    ],
    monetization: { es: "Tarifa por operación y SaaS (por validar).", en: "Per-operation fee and SaaS (to be validated)." },
    kpis: [{ es: "Error de costo estimado vs real", en: "Estimated vs actual cost error" }, { es: "Alertas anticipadas", en: "Early alerts" }],
    agents: ["Data Ingestion", "Macro Event", "FX Exposure", "Audit"],
    regulatory: { es: "No sustituye agente aduanal ni dictamen; cálculos de impuestos son estimados.", en: "Does not replace customs broker or rulings; tax figures are estimates." },
    demo: { href: "/demo#importacion", label: { es: "Demo: costo aterrizado", en: "Demo: landed cost" } },
  },
  {
    slug: "intelligence", letter: "E", name: "Pay Mex Intelligence", status: "vision",
    tagline: { es: "Inteligencia de tendencias, proveedores, demanda y señales públicas, con respeto a privacidad y términos de uso.", en: "Intelligence on trends, suppliers, demand and public signals, respecting privacy and terms of use." },
    problem: { es: "Decidir qué importar y a quién comprar se hace con intuición y fuentes no verificadas.", en: "Deciding what to import and from whom relies on intuition and unverified sources." },
    customer: { es: "Comercializadoras, retailers y fabricantes.", en: "Traders, retailers and manufacturers." },
    how: [
      { es: "Ingesta de fuentes públicas permitidas con fecha y licencia.", en: "Ingestion of permitted public sources with date and license." },
      { es: "Grafo de proveedores y productos con nivel de confianza.", en: "Supplier and product graph with confidence levels." },
      { es: "Señales con incertidumbre explícita, no predicciones garantizadas.", en: "Signals with explicit uncertainty, not guaranteed predictions." },
    ],
    monetization: { es: "Suscripción y reportes (por validar).", en: "Subscription and reports (to be validated)." },
    kpis: [{ es: "Precisión de señales vs resultado", en: "Signal precision vs outcome" }, { es: "Cobertura de proveedores", en: "Supplier coverage" }],
    agents: ["News Classification", "Entity Resolution", "Semantic Context", "Compliance"],
    regulatory: { es: "Respeto a términos de uso de fuentes y protección de datos; sin scraping de datos personales.", en: "Respect for source terms and data protection; no scraping of personal data." },
  },
];

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
