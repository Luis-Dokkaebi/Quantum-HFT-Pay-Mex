#include "kx/order_book.hpp"

namespace kx {

ApplyResult OrderBook::check_sequence(Seq seq) {
  if (last_seq_ != 0 && seq <= last_seq_) {
    ++duplicates_;
    return ApplyResult::Duplicate;
  }
  const bool gap = last_seq_ != 0 && seq != last_seq_ + 1;
  last_seq_ = seq;
  if (gap) {
    ++gaps_;
    return ApplyResult::GapDetected;
  }
  return ApplyResult::Applied;
}

void OrderBook::reduce(OrderId id, Resting& r, Qty by) {
  auto drop_level = [&](auto& side_map) {
    auto it = side_map.find(r.price);
    if (it == side_map.end()) return;
    it->second -= by;
    if (it->second <= 0) side_map.erase(it);
  };
  if (r.side == Side::Bid) drop_level(bids_); else drop_level(asks_);
  r.qty -= by;
  if (r.qty <= 0) orders_.erase(id);
}

ApplyResult OrderBook::apply(const Event& ev) {
  const ApplyResult seq_state = check_sequence(ev.seq);
  if (seq_state == ApplyResult::Duplicate) return seq_state;

  switch (ev.type) {
    case EventType::Add: {
      if (ev.qty <= 0) return ApplyResult::InvalidQty;
      if (ev.price <= 0) return ApplyResult::InvalidPrice;
      if (orders_.contains(ev.id)) return ApplyResult::DuplicateId;
      orders_.emplace(ev.id, Resting{ev.side, ev.price, ev.qty});
      if (ev.side == Side::Bid) bids_[ev.price] += ev.qty; else asks_[ev.price] += ev.qty;
      break;
    }
    case EventType::Cancel:
    case EventType::Execute: {
      auto it = orders_.find(ev.id);
      if (it == orders_.end()) return ApplyResult::UnknownOrder;
      if (ev.qty <= 0) return ApplyResult::InvalidQty;
      const Qty by = ev.qty > it->second.qty ? it->second.qty : ev.qty;
      reduce(ev.id, it->second, by);
      break;
    }
  }
  return seq_state;
}

std::optional<Level> OrderBook::best_bid() const {
  if (bids_.empty()) return std::nullopt;
  return Level{bids_.begin()->first, bids_.begin()->second};
}

std::optional<Level> OrderBook::best_ask() const {
  if (asks_.empty()) return std::nullopt;
  return Level{asks_.begin()->first, asks_.begin()->second};
}

std::optional<Price> OrderBook::spread() const {
  auto b = best_bid();
  auto a = best_ask();
  if (!b || !a) return std::nullopt;
  return a->price - b->price;
}

std::optional<double> OrderBook::imbalance() const {
  auto b = best_bid();
  auto a = best_ask();
  if (!b || !a) return std::nullopt;
  return static_cast<double>(b->qty - a->qty) / static_cast<double>(b->qty + a->qty);
}

std::optional<double> OrderBook::microprice() const {
  auto b = best_bid();
  auto a = best_ask();
  if (!b || !a) return std::nullopt;
  const double bq = static_cast<double>(b->qty);
  const double aq = static_cast<double>(a->qty);
  return (static_cast<double>(a->price) * bq + static_cast<double>(b->price) * aq) / (bq + aq);
}

Qty OrderBook::depth(Side side, int levels) const {
  Qty total = 0;
  int n = 0;
  auto sum = [&](const auto& m) {
    for (const auto& [px, q] : m) {
      if (n++ >= levels) break;
      total += q;
    }
  };
  if (side == Side::Bid) sum(bids_); else sum(asks_);
  return total;
}

bool OrderBook::crossed() const {
  auto s = spread();
  return s.has_value() && *s <= 0;
}

std::uint64_t OrderBook::fingerprint() const {
  // FNV-1a over (side, price, qty) of every level, in book order.
  std::uint64_t h = 1469598103934665603ULL;
  auto mix = [&](std::uint64_t v) {
    for (int i = 0; i < 8; ++i) {
      h ^= (v >> (i * 8)) & 0xFFU;
      h *= 1099511628211ULL;
    }
  };
  for (const auto& [px, q] : bids_) { mix(1); mix(static_cast<std::uint64_t>(px)); mix(static_cast<std::uint64_t>(q)); }
  for (const auto& [px, q] : asks_) { mix(2); mix(static_cast<std::uint64_t>(px)); mix(static_cast<std::uint64_t>(q)); }
  return h;
}

std::string to_string(ApplyResult r) {
  switch (r) {
    case ApplyResult::Applied: return "applied";
    case ApplyResult::Duplicate: return "duplicate";
    case ApplyResult::GapDetected: return "gap_detected";
    case ApplyResult::UnknownOrder: return "unknown_order";
    case ApplyResult::InvalidQty: return "invalid_qty";
    case ApplyResult::InvalidPrice: return "invalid_price";
    case ApplyResult::DuplicateId: return "duplicate_id";
  }
  return "unknown";
}

}  // namespace kx
