# Motor de referencia — C++ / Rust / ROOT

Estado: **PROTOTIPO**. Código funcional y probado en este repositorio. No es productivo,
no se conecta a ningún mercado, broker ni banco, y no ejecuta órdenes reales.

| Componente | Rol | Por qué ese lenguaje |
|---|---|---|
| `cpp/` | Ruta caliente: libro de órdenes L2, replay de eventos, benchmark de latencia | Control de memoria y layout, latencia determinista |
| `rust/` | Frontera de seguridad: dinero tipado, gate de riesgo pre-trade, gateway de ejecución **solo papel** | Seguridad de memoria (`#![forbid(unsafe_code)]`), tipos que impiden estados inválidos |
| `root/` | Análisis fuera de línea: histogramas de latencia, riesgo de cola | Herramientas estadísticas de CERN ROOT; nunca en la ruta de ejecución |

## C++ (`cpp/`)

- `include/kx/order_book.hpp`, `src/order_book.cpp`: libro con precios en ticks enteros,
  detección de huecos y duplicados de secuencia, huella (fingerprint) FNV-1a del estado.
- `src/replay.cpp` → `kx_replay <eventos.csv>`: reproduce un archivo de eventos.
- `src/bench.cpp` → `kx_bench [n] [latencias.csv]`: benchmark sintético con semilla fija.
- `tests/test_order_book.cpp`: pruebas unitarias.

```bash
# Debug con ASan + UBSan
cmake -S engine/cpp -B engine/cpp/build -DCMAKE_BUILD_TYPE=Debug -DKX_SANITIZE=ON
cmake --build engine/cpp/build
ctest --test-dir engine/cpp/build --output-on-failure

# Release para benchmark
cmake -S engine/cpp -B engine/cpp/build-rel -DCMAKE_BUILD_TYPE=Release
cmake --build engine/cpp/build-rel
./engine/cpp/build-rel/kx_bench 1000000 latencies.csv
```

Los resultados medidos (VM compartida de 4 vCPU, no hardware de colocation) están en
`src/content/benchmark.ts` y se muestran en `/quant-lab/hft`. No son comparables con
sistemas productivos.

## Rust (`rust/`)

- `money.rs`: montos en unidades menores enteras por moneda; sin `f64` para dinero.
- `risk_gate.rs`: límites de tamaño, nocional, posición, collar de precio y kill switch.
  Un `ApprovedOrder` solo puede construirlo el gate.
- `execution.rs`: `ExecutionGateway` acepta solo `ApprovedOrder` y opera en papel.

```bash
cd engine/rust
cargo test
cargo clippy --all-targets -- -D warnings
```

## ROOT (`root/`)

No ejecutado en este entorno (ROOT no instalado). Uso:

```bash
./engine/cpp/build-rel/kx_bench 1000000 latencies.csv
root -l -b -q 'engine/root/latency_hist.C("latencies.csv")'
root -l -b -q 'engine/root/tail_risk.C("losses.csv", 0.95)'  # CSV con encabezado "loss"
```

## Reglas

- Sin spoofing, layering, wash trading, quote stuffing ni abuso de mercado.
- Sin estrategias con información privilegiada.
- Ningún código auto-modificado llega a producción sin pruebas, revisión humana,
  aprobación, versionado y rollback.
