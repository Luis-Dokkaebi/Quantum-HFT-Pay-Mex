// Deterministic synthetic event generator (research only; no market data).
#pragma once

#include <random>
#include <vector>

#include "kx/order_book.hpp"

namespace kx {

// Generates `n` events around a mid of `mid_ticks`. Same seed => same stream.
inline std::vector<Event> synthetic_events(std::size_t n, std::uint64_t seed, Price mid_ticks = 10000) {
  std::mt19937_64 rng(seed);
  std::uniform_real_distribution<double> u(0.0, 1.0);
  std::geometric_distribution<int> offset(0.35);
  std::uniform_int_distribution<Qty> qty(1, 500);
  std::vector<Event> out;
  out.reserve(n);
  std::vector<OrderId> live;
  live.reserve(n);
  OrderId next_id = 1;
  for (std::size_t i = 0; i < n; ++i) {
    Event ev{};
    ev.seq = i + 1;
    const double r = u(rng);
    if (live.size() < 64 || r < 0.55) {
      ev.type = EventType::Add;
      ev.id = next_id++;
      ev.side = u(rng) < 0.5 ? Side::Bid : Side::Ask;
      const Price off = 1 + offset(rng);
      ev.price = ev.side == Side::Bid ? mid_ticks - off : mid_ticks + off;
      ev.qty = qty(rng);
      live.push_back(ev.id);
    } else {
      std::uniform_int_distribution<std::size_t> pick(0, live.size() - 1);
      const std::size_t k = pick(rng);
      ev.type = r < 0.85 ? EventType::Cancel : EventType::Execute;
      ev.id = live[k];
      ev.qty = 1000000;  // full reduce; book clamps to resting qty
      live[k] = live.back();
      live.pop_back();
    }
    out.push_back(ev);
  }
  return out;
}

}  // namespace kx
