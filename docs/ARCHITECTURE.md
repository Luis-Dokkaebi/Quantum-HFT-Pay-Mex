# Arquitectura

Estado general: sitio = PROTOTIPO funcional; motor = PROTOTIPO; integraciones externas = EN DESARROLLO / VISIÓN.

## Capas

```
Navegador ──► Next.js 16 (App Router, Vercel)
               ├─ Páginas estáticas (SSG) bilingües ES/EN
               ├─ Demos cliente: simuladores deterministas en src/lib/sim (datos sintéticos)
               ├─ /api/forms/[kind]  validación zod, CSRF same-origin, rate limit, honeypot
               │     └─ FORMS_WEBHOOK_URL (opcional) — sin almacenamiento local
               └─ proxy.ts  Basic Auth para /data-room/vault (cerrado si faltan credenciales)

Motor de referencia (fuera de Vercel, sin conexión a mercado)
   C++20  libro de órdenes / replay / benchmark     ← ruta caliente
   Rust   dinero tipado / gate de riesgo / gateway papel  ← frontera de seguridad
   ROOT   análisis de latencia y colas               ← investigación offline
```

## Roles diferenciados Rust / C++ / ROOT

| Tarea | Lenguaje | Justificación | Estado |
|---|---|---|---|
| Libro de órdenes, normalización de feed, replay | C++20 | Layout de memoria, latencia de cola predecible | PROTOTIPO |
| Gate de riesgo pre-trade, límites, kill switch | Rust | Seguridad de memoria; tipos que impiden saltarse el gate | PROTOTIPO |
| Gateway de ejecución | Rust | Solo papel; ninguna conexión a venue | PROTOTIPO (papel) |
| Conexión a venues / FIX / ITCH | C++ o Rust | Requiere acuerdos, certificación y licencias | VISIÓN |
| Histogramas de latencia, EVT/ES | ROOT | Herramientas estadísticas maduras | PROTOTIPO (no ejecutado aquí) |
| Agentes de documentos y gobierno de datos | TypeScript / Python | Orquestación, no ruta crítica | DEMO |

## Bilingüe

`<T es en />` renderiza ambos idiomas; CSS (`html[data-lang]`) oculta uno. Un script
inline aplica la preferencia guardada antes del primer pintado. Algunas fichas
detalladas (ventures, matemáticas, módulos) siguen solo en español: pendiente.

## Simuladores (`src/lib/sim`)

Todos con semilla fija (mulberry32), por lo que son reproducibles y probados:
libro de órdenes, landed cost Monte Carlo, FX (Garman–Kohlhagen + escenarios),
conciliación tipo sheaf, propagación de exposición en grafo, máximo nulo de Sharpe
(deflated Sharpe), pipeline de documentos con cadena de auditoría FNV-1a.

## Arquitectura de agentes

`src/content/agents.ts` define 20 agentes de referencia y un objetivo editable de
1,137 agentes. Ese número es **VISIÓN** (objetivo arquitectónico), no un sistema en
operación. Ciclo de evolución de 11 pasos con revisión humana obligatoria; ningún
cambio auto-generado llega a producción sin pruebas, revisión, aprobación, versión y rollback.
