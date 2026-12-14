// Deterministic CSV replay: seq,type(A|C|E),id,side(B|S),price_ticks,qty
// Prints top of book, feed-quality counters and state fingerprint.
#include <cstdio>
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>

#include "kx/order_book.hpp"

int main(int argc, char** argv) {
  if (argc < 2) {
    std::cerr << "usage: kx_replay <events.csv>\n";
    return 2;
  }
  std::ifstream in(argv[1]);
  if (!in) {
    std::cerr << "cannot open " << argv[1] << "\n";
    return 2;
  }
  kx::OrderBook book;
  std::string line;
  std::size_t lineno = 0;
  std::size_t rejected = 0;
  while (std::getline(in, line)) {
    ++lineno;
    if (line.empty() || line[0] == '#') continue;
    std::stringstream ss(line);
    std::string f[6];
    for (auto& x : f) std::getline(ss, x, ',');
    try {
      kx::Event ev{};
      ev.seq = std::stoull(f[0]);
      ev.type = f[1] == "A" ? kx::EventType::Add : f[1] == "C" ? kx::EventType::Cancel : kx::EventType::Execute;
      ev.id = std::stoull(f[2]);
      ev.side = f[3] == "S" ? kx::Side::Ask : kx::Side::Bid;
      ev.price = std::stoll(f[4]);
      ev.qty = std::stoll(f[5]);
      const auto r = book.apply(ev);
      if (r != kx::ApplyResult::Applied && r != kx::ApplyResult::GapDetected) {
        ++rejected;
        std::cerr << "line " << lineno << ": " << kx::to_string(r) << "\n";
      }
    } catch (const std::exception& e) {
      ++rejected;
      std::cerr << "line " << lineno << ": parse error (" << e.what() << ")\n";
    }
  }
  const auto b = book.best_bid();
  const auto a = book.best_ask();
  std::printf("best_bid=%lld@%lld best_ask=%lld@%lld gaps=%llu duplicates=%llu rejected=%zu fingerprint=%016llx\n",
              b ? static_cast<long long>(b->price) : -1LL, b ? static_cast<long long>(b->qty) : 0LL,
              a ? static_cast<long long>(a->price) : -1LL, a ? static_cast<long long>(a->qty) : 0LL,
              static_cast<unsigned long long>(book.gaps()), static_cast<unsigned long long>(book.duplicates()), rejected,
              static_cast<unsigned long long>(book.fingerprint()));
  return 0;
}
