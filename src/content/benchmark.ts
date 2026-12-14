/**
 * Resultado medido de engine/cpp/src/bench.cpp (no estimado).
 * Re-ejecutar y actualizar: ./engine/cpp/build-rel/kx_bench 1000000
 */
export const BENCHMARK = {
  date: "2026-12-14",
  host: "VM cloud compartida, 4 vCPU Intel Xeon @ 2.30GHz (entorno de build, no hardware de producción)",
  compiler: "g++ 13.3, C++20, CMake Release (-O3)",
  events: 1_000_000,
  runs: [
    { p50: 89, p95: 315, p99: 436, p999: 667, max: 5_243_607, eps: 5_699_753 },
    { p50: 88, p95: 417, p99: 572, p999: 827, max: 5_487_121, eps: 5_257_674 },
  ],
  fingerprint: "f420027ac91593d2",
  scope: "Solo OrderBook::apply en proceso (std::map baseline). Excluye red, decodificación de feed, kernel bypass y gateway. Incluye overhead de steady_clock. No es latencia de ida y vuelta a un venue.",
};
