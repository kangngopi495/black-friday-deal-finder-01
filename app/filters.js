// DealHound filters: search text, category, store, minimum discount, the
// genuine-only switch, and sorting. Every filter reads the same state object,
// so the result count and the grid always agree with the controls on screen.

const FILTER_STATE = {
  search: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  genuineOnly: false,
  sort: "score",
};

const GENUINE_VERDICTS = ["Real Deal", "Strong Deal"];

function dealMatches(deal) {
  if (FILTER_STATE.category !== "All" && deal.cat !== FILTER_STATE.category) return false;
  if (FILTER_STATE.store !== "All" && deal.store !== FILTER_STATE.store) return false;
  if (FILTER_STATE.minDiscount > 0 && discountPercent(deal) < FILTER_STATE.minDiscount) return false;
  if (FILTER_STATE.genuineOnly && !GENUINE_VERDICTS.includes(deal.verdict)) return false;
  if (FILTER_STATE.search) {
    const hay = (deal.name + " " + deal.store + " " + deal.cat).toLowerCase();
    const words = FILTER_STATE.search.toLowerCase().split(/\s+/).filter(Boolean);
    for (const word of words) {
      if (!hay.includes(word)) return false;
    }
  }
  return true;
}

function compareDeals(a, b) {
  if (FILTER_STATE.sort === "discount") return discountPercent(b) - discountPercent(a);
  if (FILTER_STATE.sort === "price") return a.sale - b.sale;
  if (FILTER_STATE.sort === "savings") return savedAmount(b) - savedAmount(a);
  return dealScore(b) - dealScore(a);
}

function filteredDeals() {
  return DEALS.filter(dealMatches).sort(compareDeals);
}

function storeList() {
  const seen = [];
  for (const deal of DEALS) {
    if (!seen.includes(deal.store)) seen.push(deal.store);
  }
  return seen.sort();
}

function categoryList() {
  const seen = [];
  for (const deal of DEALS) {
    if (!seen.includes(deal.cat)) seen.push(deal.cat);
  }
  return seen;
}

function dealStats() {
  const discounts = DEALS.map(discountPercent);
  return {
    total: DEALS.length,
    stores: storeList().length,
    categories: categoryList().length,
    minDiscount: Math.min.apply(null, discounts),
    maxDiscount: Math.max.apply(null, discounts),
    realDeals: DEALS.filter((d) => d.verdict === "Real Deal").length,
    genuine: DEALS.filter((d) => GENUINE_VERDICTS.includes(d.verdict)).length,
  };
}
