export const DATA_ROOM: { id: string; es: string; en: string; items: string; state: string }[] = [
  { id: "01", es: "Executive", en: "Executive", items: "One-pager, deck, tesis y roadmap.", state: "Tesis y roadmap en este sitio; deck pendiente." },
  { id: "02", es: "Corporate", en: "Corporate", items: "Sociedad, cap table, propiedad intelectual y acuerdos.", state: "Pendiente: no publicado." },
  { id: "03", es: "Product", en: "Product", items: "Roadmap, demos, especificaciones y versiones.", state: "Demos y especificaciones en este repositorio." },
  { id: "04", es: "Technology", en: "Technology", items: "Arquitectura, seguridad, APIs y pruebas.", state: "docs/ y engine/ en el repositorio." },
  { id: "05", es: "Commercial", en: "Commercial", items: "Pipeline, clientes autorizados, pilotos y contratos.", state: "Vacío: no existen clientes ni contratos declarados." },
  { id: "06", es: "Financial", en: "Financial", items: "Estados, presupuesto, runway, proyecciones y supuestos.", state: "Pendiente: requiere presupuesto real." },
  { id: "07", es: "Risk & Compliance", en: "Risk & Compliance", items: "Matriz de riesgos, privacidad, AML si aplica y opiniones legales.", state: "Matriz de riesgos en docs/RISK_MATRIX.md; opiniones legales pendientes." },
  { id: "08", es: "Quant Lab", en: "Quant Lab", items: "Hipótesis, datasets autorizados, metodología, backtests, OOS y stress tests.", state: "Metodología y benchmark sintético; sin backtests sobre datos reales." },
  { id: "09", es: "Partnerships", en: "Partnerships", items: "Acuerdos firmados separados de propuestas no firmadas.", state: "Firmados: ninguno. Propuestas: borrador 2027 (privado)." },
];

export const DATA_ROOM_ROLES = [
  { role: "Inversionista invitado", access: "01, 03, 04, 07, 08", expiry: "30 días" },
  { role: "Socio estratégico", access: "01, 03, 04, 08, 09 (solo su propuesta)", expiry: "60 días" },
  { role: "Asesor legal/financiero", access: "Todas", expiry: "90 días" },
  { role: "Equipo fundador", access: "Todas + administración", expiry: "Sin expiración; MFA obligatorio" },
];
