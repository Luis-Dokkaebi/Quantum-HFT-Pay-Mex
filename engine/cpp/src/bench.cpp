// Per-event latency benchmark of OrderBook::apply on synthetic events.
// Methodology: warm-up pass, then N timed events with steady_clock around each
// apply(); reports percentiles in nanoseconds. Measures in-process book update
// only: no network, no feed decoding, no kernel bypass. Results depend on host
// hardware and load; they are NOT venue round-trip latency.
#include <algorithm>
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <string>
#include <vector>

#include "kx/order_book.hpp"
#include "kx/synthetic.hpp"

int main(int argc, char** argv) {
  const std::size_t n = argc > 1 ? std::strtoull(argv[1], nullptr, 10) : 1000000;
  const auto events = kx::synthetic_events(n, 42);

  {  // warm-up on a separate book
    kx::OrderBook warm;
    for (const auto& e : events) warm.apply(e);
  }

  kx::OrderBook book;
  std::vector<std::int64_t> ns;
  ns.reserve(n);
  const auto t0 = std::chrono::steady_clock::now();
  for (const auto& e : events) {
    const auto a = std::chrono::steady_clock::now();
    book.apply(e);
    const auto b = std::chrono::steady_clock::now();
    ns.push_back(std::chrono::duration_cast<std::chrono::nanoseconds>(b - a).count());
  }
  const auto t1 = std::chrono::steady_clock::now();
  if (argc > 2) {  // optional raw dump for ROOT analysis (engine/root/latency_hist.C)
    std::ofstream dump(argv[2]);
    dump << "latency_ns\n";
    for (const auto v : ns) dump << v << '\n';
  }
  std::sort(ns.begin(), ns.end());
  auto pct = [&](double q) { return ns[static_cast<std::size_t>(q * static_cast<double>(ns.size() - 1))]; };
  const double secs = std::chrono::duration<double>(t1 - t0).count();
  std::printf("{\"events\":%zu,\"p50_ns\":%lld,\"p95_ns\":%lld,\"p99_ns\":%lld,\"p999_ns\":%lld,\"max_ns\":%lld,"
              "\"throughput_eps\":%.0f,\"fingerprint\":\"%016llx\",\"resting_orders\":%zu}\n",
              n, static_cast<long long>(pct(0.50)), static_cast<long long>(pct(0.95)), static_cast<long long>(pct(0.99)),
              static_cast<long long>(pct(0.999)), static_cast<long long>(ns.back()), static_cast<double>(n) / secs,
              static_cast<unsigned long long>(book.fingerprint()), book.order_count());
  return 0;
}
