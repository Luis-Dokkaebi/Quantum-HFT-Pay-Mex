# Quantum-HFT-Pay-Mex — KIILONOVA × PAY MEX

Sitio institucional bilingüe (ES principal / EN secundario) de la alianza propuesta
KIILONOVA × PAY MEX: productos, Quant Lab, demos interactivas con datos sintéticos,
Venture Studio (33 oportunidades), open banking, inversionistas, data room y un motor
de referencia en C++ / Rust / ROOT.

> **Estado de veracidad.** Todo el contenido lleva una etiqueta: REAL VERIFICADO,
> PROTOTIPO, DEMO, EN DESARROLLO, PILOTO PROPUESTO o VISIÓN. No se declaran clientes,
> pilotos firmados, ingresos, AUM, licencias ni alianzas firmadas. Las demos usan datos
> sintéticos con semilla fija y no se conectan a mercados, bancos, aduanas ni proveedores.
> Ver [docs/CLAIMS_NEEDING_EVIDENCE.md](docs/CLAIMS_NEEDING_EVIDENCE.md).

## Requisitos

- Node.js 20+ (probado con 22) y npm
- Opcional: CMake 3.20+ y g++/clang++ con C++20 (motor C++)
- Opcional: Rust 1.75+ (crate de riesgo/ejecución en papel)
- Opcional: CERN ROOT 6 (macros de análisis; no ejecutadas en CI)

## Instalación y ejecución

```bash
npm ci
cp .env.example .env.local   # opcional; ver variables abajo
npm run dev                  # http://localhost:3000
```

Producción local:

```bash
npm run build
npm start
```

## Pruebas

```bash
npm run lint        # tsc --noEmit
npm test            # vitest: 49 pruebas unitarias (simuladores, formularios, auth)
npm run build && npm start &
BASE_URL=http://localhost:3000 npm run test:e2e   # 27 rutas × móvil/escritorio (Playwright)
```

Motor:

```bash
cmake -S engine/cpp -B engine/cpp/build -DKX_SANITIZE=ON && cmake --build engine/cpp/build && ctest --test-dir engine/cpp/build
cd engine/rust && cargo test && cargo clippy --all-targets -- -D warnings
```

Ver [engine/README.md](engine/README.md).

## Variables de entorno

| Variable | Uso | Si falta |
|---|---|---|
| `DATA_ROOM_USER` / `DATA_ROOM_PASSWORD` | Basic Auth de `/data-room/vault` | La bóveda responde 503 (cerrada por defecto) |
| `FORMS_WEBHOOK_URL` | Destino de formularios (reunión, data room, piloto) | Modo staging: se valida y no se almacena nada |

Nunca subas secretos al repositorio. `.env.example` no contiene valores.

## Estructura

```
src/app/            rutas (App Router) y API de formularios
src/components/     UI, demos y explorador del Venture Studio
src/content/        contenido tipado (productos, ventures, matemáticas, legal)
src/lib/sim/        simuladores deterministas (libro de órdenes, FX, landed cost…)
src/proxy.ts        control de acceso a la bóveda del data room
engine/cpp|rust|root  motor de referencia (no productivo, sin conexión a mercado)
tests/unit|e2e      pruebas
docs/               arquitectura, despliegue, seguridad, riesgos, pendientes
```

## Documentación

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — arquitectura y roles Rust / C++ / ROOT
- [docs/DEPLOY.md](docs/DEPLOY.md) — despliegue en Vercel
- [docs/SECURITY.md](docs/SECURITY.md) — controles de seguridad y su estado
- [docs/INTEGRATIONS_PENDING.md](docs/INTEGRATIONS_PENDING.md) — integraciones pendientes
- [docs/RISK_MATRIX.md](docs/RISK_MATRIX.md) — matriz de riesgos
- [docs/CLAIMS_NEEDING_EVIDENCE.md](docs/CLAIMS_NEEDING_EVIDENCE.md) — afirmaciones que requieren evidencia

## Aviso

Pay Mex no es banco, aseguradora, casa de bolsa, custodio, transmisor de dinero ni
fondo regulado. Nada en este sitio es oferta de valores, asesoría de inversión ni
promesa de rendimiento. El sitio no ejecuta operaciones reales.
