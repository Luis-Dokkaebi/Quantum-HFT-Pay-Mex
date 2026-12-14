// ROOT macro: Expected Shortfall and peaks-over-threshold (GPD) fit on a loss series.
// Input: CSV with header "loss" (positive = loss), e.g. simulated PnL from replay.
//
//   root -l -b -q 'engine/root/tail_risk.C("losses.csv", 0.95)'
//
// Reminder: historical tails do not describe every future scenario.
#include <TCanvas.h>
#include <TF1.h>
#include <TH1D.h>
#include <TMath.h>
#include <fstream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>

void tail_risk(const char* path = "losses.csv", double alpha = 0.95) {
  std::ifstream in(path);
  if (!in) { Error("tail_risk", "cannot open %s", path); return; }
  std::string header; std::getline(in, header);
  std::vector<double> L; double x;
  while (in >> x) L.push_back(x);
  if (L.size() < 100) { Error("tail_risk", "need at least 100 observations"); return; }
  std::sort(L.begin(), L.end());
  const size_t k = static_cast<size_t>(alpha * (L.size() - 1));
  const double var = L[k];
  const double es = std::accumulate(L.begin() + k, L.end(), 0.0) / double(L.size() - k);
  Printf("VaR(%.3f)=%.6g  ES(%.3f)=%.6g  n=%zu", alpha, var, alpha, es, L.size());

  // Peaks over threshold u = VaR: fit GPD to exceedances y = L - u.
  std::vector<double> y; for (size_t i = k; i < L.size(); ++i) y.push_back(L[i] - var);
  TH1D h("exc", "Exceedances over VaR;loss - u;count", 40, 0, y.back() * 1.01);
  for (double e : y) h.Fill(e);
  TF1 gpd("gpd", "[0]*(1/[2])*TMath::Power(1+[1]*x/[2], -1/[1]-1)", 0, y.back());
  gpd.SetParameters(h.Integral("width"), 0.1, TMath::Mean(y.begin(), y.end()));
  gpd.SetParLimits(1, -0.5, 1.0); gpd.SetParLimits(2, 1e-9, 1e9);
  h.Fit(&gpd, "QL");
  Printf("GPD xi=%.4f sigma=%.6g (chi2/ndf=%.2f)", gpd.GetParameter(1), gpd.GetParameter(2), gpd.GetChisquare() / std::max(1, gpd.GetNDF()));
  TCanvas c("c", "tail", 900, 600); c.SetLogy(); h.Draw(); c.SaveAs("tail_risk.pdf");
}
