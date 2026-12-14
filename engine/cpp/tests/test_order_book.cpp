// Minimal self-contained test runner (no external deps) for CTest.
#include <cmath>
#include <cstdio>
#include <cstdlib>

#include "kx/order_book.hpp"
#include "kx/synthetic.hpp"

using namespace kx;

static int failures = 0;
#define CHECK(cond)                                                     \
  do {                                                                  \
    if (!(cond)) {                                                      \
      std::fprintf(stderr, "FAIL %s:%d: %s\n", __FILE__, __LINE__, #cond); \
      ++failures;                                                       \
    }                                                                   \
  } while (0)

static Event add(Seq s, OrderId id, Side side, Price px, Qty q) { return {s, EventType::Add, id, side, px, q}; }
static Event cancel(Seq s, OrderId id, Qty q) { return {s, EventType::Cancel, id, Side::Bid, 0, q}; }
static Event exec(Seq s, OrderId id, Qty q) { return {s, EventType::Execute, id, Side::Bid, 0, q}; }

static void test_top_of_book() {
  OrderBook b;
  CHECK(b.apply(add(1, 1, Side::Bid, 9999, 100)) == ApplyResult::Applied);
  CHECK(b.apply(add(2, 2, Side::Ask, 10001, 300)) == ApplyResult::Applied);
  CHECK(b.spread().value() == 2);
  CHECK(std::fabs(b.imbalance().value() - (-0.5)) < 1e-12);
  // microprice = (ask*bidQ + bid*askQ)/(bidQ+askQ) = (10001*100 + 9999*300)/400
  CHECK(std::fabs(b.microprice().value() - 9999.5) < 1e-9);
}

static void test_cancel_and_execute_remove_levels() {
  OrderBook b;
  b.apply(add(1, 1, Side::Bid, 100, 50));
  b.apply(add(2, 2, Side::Bid, 100, 25));
  CHECK(b.best_bid()->qty == 75);
  b.apply(exec(3, 1, 20));
  CHECK(b.best_bid()->qty == 55);
  b.apply(cancel(4, 1, 1000));  // over-cancel clamps to resting qty
  CHECK(b.best_bid()->qty == 25);
  b.apply(cancel(5, 2, 25));
  CHECK(!b.best_bid().has_value());
  CHECK(b.order_count() == 0);
}

static void test_sequence_gap_and_duplicates() {
  OrderBook b;
  b.apply(add(1, 1, Side::Bid, 100, 10));
  CHECK(b.apply(add(1, 9, Side::Bid, 100, 10)) == ApplyResult::Duplicate);
  CHECK(b.best_bid()->qty == 10);  // duplicate not applied (idempotent)
  CHECK(b.apply(add(5, 2, Side::Ask, 101, 10)) == ApplyResult::GapDetected);
  CHECK(b.gaps() == 1);
  CHECK(b.duplicates() == 1);
}

static void test_rejects_invalid_input() {
  OrderBook b;
  CHECK(b.apply(add(1, 1, Side::Bid, 100, 0)) == ApplyResult::InvalidQty);
  CHECK(b.apply(add(2, 2, Side::Bid, -5, 10)) == ApplyResult::InvalidPrice);
  CHECK(b.apply(cancel(3, 77, 10)) == ApplyResult::UnknownOrder);
  b.apply(add(4, 3, Side::Bid, 100, 10));
  CHECK(b.apply(add(5, 3, Side::Bid, 100, 10)) == ApplyResult::DuplicateId);
}

static void test_deterministic_replay() {
  const auto evs = synthetic_events(50000, 2027);
  OrderBook a;
  OrderBook b;
  for (const auto& e : evs) a.apply(e);
  for (const auto& e : synthetic_events(50000, 2027)) b.apply(e);
  CHECK(a.fingerprint() == b.fingerprint());
  CHECK(!a.crossed());
  CHECK(a.gaps() == 0);
}

int main() {
  test_top_of_book();
  test_cancel_and_execute_remove_levels();
  test_sequence_gap_and_duplicates();
  test_rejects_invalid_input();
  test_deterministic_replay();
  if (failures) {
    std::fprintf(stderr, "%d failure(s)\n", failures);
    return EXIT_FAILURE;
  }
  std::puts("all order book tests passed");
  return EXIT_SUCCESS;
}
