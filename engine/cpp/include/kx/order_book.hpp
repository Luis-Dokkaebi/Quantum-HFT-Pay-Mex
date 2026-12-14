// Kiilonova Market Microstructure Lab — Limit Order Book (research prototype).
// Status: PROTOTYPE. Not connected to any venue. Baseline std::map implementation;
// cache-friendly flat-array variant is a measured next step, not an assumption.
#pragma once

#include <cstdint>
#include <functional>
#include <map>
#include <optional>
#include <string>
#include <unordered_map>

namespace kx {

using Price = std::int64_t;  // integer ticks: never floating point for prices
using Qty = std::int64_t;
using OrderId = std::uint64_t;
using Seq = std::uint64_t;

enum class Side : std::uint8_t { Bid, Ask };
enum class EventType : std::uint8_t { Add, Cancel, Execute };

struct Event {
  Seq seq{};
  EventType type{};
  OrderId id{};
  Side side{};
  Price price{};
  Qty qty{};
};

enum class ApplyResult : std::uint8_t {
  Applied,
  Duplicate,      // seq already seen: ignored (idempotent)
  GapDetected,    // seq jumped: applied, gap recorded, consumer must resync
  UnknownOrder,   // cancel/execute for an id we do not hold
  InvalidQty,
  InvalidPrice,
  DuplicateId,
};

struct Level {
  Price price{};
  Qty qty{};
};

class OrderBook {
 public:
  ApplyResult apply(const Event& ev);

  [[nodiscard]] std::optional<Level> best_bid() const;
  [[nodiscard]] std::optional<Level> best_ask() const;
  [[nodiscard]] std::optional<Price> spread() const;
  [[nodiscard]] std::optional<double> imbalance() const;   // (bidQ - askQ)/(bidQ + askQ) at top
  [[nodiscard]] std::optional<double> microprice() const;  // in ticks
  [[nodiscard]] Qty depth(Side side, int levels) const;
  [[nodiscard]] bool crossed() const;

  [[nodiscard]] Seq last_seq() const { return last_seq_; }
  [[nodiscard]] std::uint64_t gaps() const { return gaps_; }
  [[nodiscard]] std::uint64_t duplicates() const { return duplicates_; }
  [[nodiscard]] std::size_t order_count() const { return orders_.size(); }

  // Deterministic fingerprint of the book state (for reproducible replay checks).
  [[nodiscard]] std::uint64_t fingerprint() const;

 private:
  struct Resting {
    Side side;
    Price price;
    Qty qty;
  };

  ApplyResult check_sequence(Seq seq);
  void reduce(OrderId id, Resting& r, Qty by);

  std::map<Price, Qty, std::greater<>> bids_;
  std::map<Price, Qty, std::less<>> asks_;
  std::unordered_map<OrderId, Resting> orders_;
  Seq last_seq_{0};
  std::uint64_t gaps_{0};
  std::uint64_t duplicates_{0};
};

std::string to_string(ApplyResult r);

}  // namespace kx
