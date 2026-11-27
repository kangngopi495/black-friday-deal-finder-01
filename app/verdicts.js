// DealHound verdicts: the discount percent is always computed from the two
// prices in the deal data, so the number on a card can never disagree with
// the prices beside it. The deal score blends that percent with the verdict
// strength, so a deep cut that is also a genuine low scores highest.

function discountPercent(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function savedAmount(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

function verdictBonus(verdict) {
  if (verdict === "Real Deal") return 20;
  if (verdict === "Strong Deal") return 12;
  return 0;
}

function dealScore(deal) {
  const pct = discountPercent(deal);
  const raw = Math.round(pct * 0.9 + verdictBonus(deal.verdict));
  return Math.max(0, Math.min(100, raw));
}

function verdictClass(verdict) {
  if (verdict === "Real Deal") return "verdict-real";
  if (verdict === "Strong Deal") return "verdict-strong";
  return "verdict-routine";
}

function formatPrice(value) {
  return "$" + value.toFixed(2).replace(/\.00$/, "");
}
