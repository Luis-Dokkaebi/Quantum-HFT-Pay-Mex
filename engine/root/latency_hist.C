// ROOT macro (CERN ROOT 6): latency distribution of the order-book benchmark.
// Research/analysis only — ROOT is never on the low-latency execution path.
//
//   ./engine/cpp/build-rel/kx_bench 1000000 latencies.csv
//   root -l -b -q 'engine/root/latency_hist.C("latencies.csv")'
//
// Produces latency_hist.pdf (log-scale histogram with p50/p99/p99.9 markers).
#include <TCanvas.h>
#include <TH1D.h>
#include <TLine.h>
#include <TLatex.h>
#include <TStyle.h>
#include <TMath.h>
#include <fstream>
#include <string>
#include <vector>
#include <algorithm>

void latency_hist(const char* path = "latencies.csv") {
  std::ifstream in(path);
  if (!in) { Error("latency_hist", "cannot open %s", path); return; }
  std::string header; std::getline(in, header);
  std::vector<double> v; double x;
  while (in >> x) v.push_back(x);
  if (v.empty()) { Error("latency_hist", "no data"); return; }
  std::sort(v.begin(), v.end());
  auto q = [&](double p) { return v[static_cast<size_t>(p * (v.size() - 1))]; };

  const int nb = 120; std::vector<double> edges(nb + 1);
  const double lo = std::max(1.0, v.front()), hi = v.back() * 1.01;
  for (int i = 0; i <= nb; ++i) edges[i] = lo * TMath::Power(hi / lo, double(i) / nb);
  TH1D h("h", "OrderBook::apply latency (synthetic events);ns (log);events", nb, edges.data());
  for (double t : v) h.Fill(t);

  gStyle->SetOptStat(0);
  TCanvas c("c", "latency", 900, 600); c.SetLogx(); c.SetLogy();
  h.SetLineColor(kAzure + 2); h.Draw("hist");
  const double ps[3] = {0.5, 0.99, 0.999}; const char* names[3] = {"p50", "p99", "p99.9"};
  for (int i = 0; i < 3; ++i) {
    const double val = q(ps[i]);
    auto* l = new TLine(val, 1, val, h.GetMaximum()); l->SetLineStyle(2); l->SetLineColor(kRed + 1); l->Draw();
    TLatex t; t.SetTextSize(0.03); t.DrawLatex(val * 1.05, h.GetMaximum() * 0.5 / (i + 1), Form("%s = %.0f ns", names[i], val));
  }
  c.SaveAs("latency_hist.pdf");
  Printf("n=%zu p50=%.0f p99=%.0f p99.9=%.0f max=%.0f", v.size(), q(0.5), q(0.99), q(0.999), v.back());
}
