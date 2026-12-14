# Matriz de riesgos

Probabilidad (P) e impacto (I) en escala 1–5. Evaluación cualitativa del equipo; no auditada.

| # | Riesgo | P | I | Mitigación | Estado |
|---|---|---|---|---|---|
| 1 | Afirmaciones sin evidencia leídas como hechos | 3 | 5 | Etiquetas de estado; docs/CLAIMS_NEEDING_EVIDENCE.md; noindex | Mitigado parcialmente |
| 2 | Interpretar Pay Mex como entidad regulada | 2 | 5 | Aviso legal en todas las páginas; revisión legal | Pendiente revisión legal |
| 3 | Uso de nombre o perfil de terceros sin consentimiento | 3 | 4 | Propuesta 2027 privada y no enviada; biografías retenidas hasta verificación | Mitigado parcialmente |
| 4 | Fuga de documentos del data room | 2 | 4 | Basic Auth cerrado por defecto; sin documentos reales cargados | Mitigado; SSO pendiente |
| 5 | Recolección de datos personales sensibles en formularios | 2 | 4 | Guardas de patrones sensibles; sin almacenamiento | Mitigado |
| 6 | Abuso de mercado en investigación HFT | 1 | 5 | Prohibición explícita; solo papel; gate de riesgo | Mitigado |
| 7 | Sobreajuste / falsos descubrimientos en research | 4 | 3 | Deflated Sharpe, out-of-sample, registro de pruebas | Diseñado |
| 8 | Fallo de cobertura FX (hedge imperfecto) | 3 | 4 | Escenarios, no promesas de cobertura perfecta | Diseñado |
| 9 | Dependencia de proveedores de datos | 3 | 3 | Abstracción de fuentes; múltiples proveedores | VISIÓN |
| 10 | Código auto-modificado en producción | 2 | 5 | Pruebas, revisión humana, aprobación, versionado, rollback | Política |
| 11 | Rate limit por instancia insuficiente | 3 | 2 | KV global | Pendiente |
| 12 | Riesgo regulatorio en open banking (Ley Fintech) | 3 | 4 | Asesoría legal antes de pilotos | Pendiente |
| 13 | Concentración en fundadores / equipo pequeño | 4 | 4 | Plan de contratación en modelo 2027 | Pendiente |
| 14 | Benchmarks de latencia malinterpretados | 3 | 2 | Se publica entorno (VM compartida) y método | Mitigado |
