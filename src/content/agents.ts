/**
 * Red conceptual de agentes especialistas.
 * AGENT_ARCHITECTURE_TARGET es un objetivo arquitectónico editable, NO agentes en producción.
 */
export const AGENT_ARCHITECTURE_TARGET = 1137;
export const AGENT_TARGET_STATUS = "vision" as const;

export type AgentLayer = "data" | "context" | "market" | "risk" | "governance";
export const AGENT_LAYERS: Record<AgentLayer, { es: string; en: string; color: string }> = {
  data: { es: "Datos", en: "Data", color: "#4fa3e0" },
  context: { es: "Contexto", en: "Context", color: "#6a3fb0" },
  market: { es: "Mercado", en: "Market", color: "#1f8a5b" },
  risk: { es: "Riesgo", en: "Risk", color: "#b4373a" },
  governance: { es: "Gobernanza", en: "Governance", color: "#b7791f" },
};

export const AGENTS: { name: string; layer: AgentLayer; es: string; en: string }[] = [
  { name: "Data Ingestion", layer: "data", es: "Recibe documentos y feeds autorizados; registra procedencia.", en: "Receives documents and authorized feeds; records provenance." },
  { name: "Data Quality", layer: "data", es: "Detecta gaps, outliers, duplicados y unidades inconsistentes.", en: "Detects gaps, outliers, duplicates and unit inconsistencies." },
  { name: "Entity Resolution", layer: "data", es: "Une entidades (proveedor, SKU, contraparte) entre sistemas.", en: "Resolves entities (supplier, SKU, counterparty) across systems." },
  { name: "Semantic Context", layer: "context", es: "Construye el grafo de contexto con fuente, fecha y confianza.", en: "Builds the context graph with source, date and confidence." },
  { name: "Macro Event", layer: "context", es: "Relaciona eventos macro y de bancos centrales con activos.", en: "Links macro and central bank events to assets." },
  { name: "News Classification", layer: "context", es: "Clasifica noticias y documentos regulatorios.", en: "Classifies news and regulatory documents." },
  { name: "Regime Detection", layer: "market", es: "Estima cambios de régimen con incertidumbre.", en: "Estimates regime changes with uncertainty." },
  { name: "Volatility", layer: "market", es: "Mide volatilidad realizada e implícita.", en: "Measures realized and implied volatility." },
  { name: "Liquidity", layer: "market", es: "Mide profundidad, resiliencia y capacidad de salida.", en: "Measures depth, resilience and exit capacity." },
  { name: "Market Microstructure", layer: "market", es: "Spread, imbalance, microprice, adverse selection.", en: "Spread, imbalance, microprice, adverse selection." },
  { name: "Execution Cost", layer: "market", es: "Estima slippage, impacto e implementation shortfall.", en: "Estimates slippage, impact and implementation shortfall." },
  { name: "FX Exposure", layer: "risk", es: "Calcula exposición cambiaria por vencimiento.", en: "Computes FX exposure by maturity." },
  { name: "Portfolio Risk", layer: "risk", es: "ES, concentración, escenarios.", en: "ES, concentration, scenarios." },
  { name: "Counterparty Risk", layer: "risk", es: "Exposición directa e indirecta a contrapartes.", en: "Direct and indirect counterparty exposure." },
  { name: "Compliance", layer: "governance", es: "Verifica reglas, mandatos y permisos.", en: "Checks rules, mandates and permissions." },
  { name: "Model Validation", layer: "governance", es: "Revisa supuestos, estabilidad y sesgos.", en: "Reviews assumptions, stability and bias." },
  { name: "Backtest Integrity", layer: "governance", es: "Detecta leakage, look-ahead y sobreajuste.", en: "Detects leakage, look-ahead and overfitting." },
  { name: "Drift Monitor", layer: "governance", es: "Vigila deriva de datos y desempeño.", en: "Monitors data and performance drift." },
  { name: "Audit", layer: "governance", es: "Registra decisiones, versiones y aprobaciones.", en: "Records decisions, versions and approvals." },
  { name: "Supervisor", layer: "governance", es: "Coordina agentes y escala a personas.", en: "Coordinates agents and escalates to people." },
];

export const EVOLUTION_CYCLE: { es: string; en: string }[] = [
  { es: "Detectar degradación o incumplimiento de umbral", en: "Detect degradation or threshold breach" },
  { es: "Abrir incidente con evidencia", en: "Open incident with evidence" },
  { es: "Formular hipótesis alternativas", en: "Formulate alternative hypotheses" },
  { es: "Crear rama experimental", en: "Create experimental branch" },
  { es: "Pruebas históricas y sintéticas", en: "Historical and synthetic tests" },
  { es: "Walk-forward y fuera de muestra", en: "Walk-forward and out-of-sample" },
  { es: "Comparar contra baseline", en: "Compare against baseline" },
  { es: "Revisar costos, estabilidad, sesgos y riesgo", en: "Review costs, stability, bias and risk" },
  { es: "Solicitar aprobación humana", en: "Request human approval" },
  { es: "Despliegue gradual con versionado", en: "Gradual versioned rollout" },
  { es: "Monitorear y revertir si falla", en: "Monitor and roll back on failure" },
];
