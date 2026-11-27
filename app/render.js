// DealHound render: draws the deal grid, the result count, and the single-deal
// detail view. Every card shows the product, store, sale price, usual price,
// computed discount, store link, check time and source, verdict and score.
// The detail view also compares the same product across stores when the
// product was found at more than one store.

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function dealCard(deal) {
  const pct = discountPercent(deal);
  const score = dealScore(deal);
  const saved = savedAmount(deal);
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="card-top"><span class="store-badge">' + escapeHtml(deal.store) + '</span>' +
    '<span class="cat-badge">' + escapeHtml(deal.cat) + '</span></div>' +
    '<h3 class="card-name">' + escapeHtml(deal.name) + '</h3>' +
    '<div class="price-row"><span class="sale">' + formatPrice(deal.sale) + '</span>' +
    '<span class="usual">' + formatPrice(deal.usual) + '</span>' +
    '<span class="off-badge">-' + pct + '%</span></div>' +
    '<p class="save-line">You save ' + formatPrice(saved) + '</p>' +
    '<p class="verdict ' + verdictClass(deal.verdict) + '">' + escapeHtml(deal.verdict) +
    ' &middot; Score ' + score + '/100</p>' +
    '<p class="evidence">' + escapeHtml(deal.evidence) + '</p>' +
    (deal.code ? '<p class="code-line">Deal note: ' + escapeHtml(deal.code) + '</p>' : '') +
    '<p class="checked-line">Checked ' + CHECKED + ' &middot; Source: ' + escapeHtml(deal.source) + '</p>' +
    '<div class="card-actions"><a class="shop-btn" href="' + escapeHtml(deal.url) + '" target="_blank" rel="noopener">View at ' + escapeHtml(deal.store) + ' &rarr;</a>' +
    '<a class="detail-btn" href="#/deal/' + deal.id + '">Details</a></div>' +
    '</article>'
  );
}

function sortLabel() {
  if (FILTER_STATE.sort === "discount") return "Sorted by biggest discount.";
  if (FILTER_STATE.sort === "price") return "Sorted by lowest price.";
  if (FILTER_STATE.sort === "savings") return "Sorted by biggest saving.";
  return "Sorted by best deal score.";
}

function renderGrid() {
  const list = filteredDeals();
  const grid = document.getElementById("deal-grid");
  const count = document.getElementById("result-count");
  const stats = dealStats();
  if (count) {
    count.textContent = list.length + " of " + stats.total + " deals shown";
  }
  const sortEl = document.getElementById("sort-label");
  if (sortEl) sortEl.textContent = sortLabel();
  if (!grid) return;
  if (list.length === 0) {
    grid.innerHTML = '<p class="empty-note">No deals match these filters. Loosen the discount or clear the search.</p>';
    return;
  }
  grid.innerHTML = list.map(dealCard).join("");
}

function renderStats() {
  const stats = dealStats();
  const el = document.getElementById("stats-bar");
  if (!el) return;
  el.innerHTML =
    '<span><strong>' + stats.total + '</strong> verified deals</span>' +
    '<span><strong>' + stats.stores + '</strong> stores</span>' +
    '<span><strong>' + stats.categories + '</strong> categories</span>' +
    '<span><strong>' + stats.minDiscount + '%&ndash;' + stats.maxDiscount + '%</strong> off</span>' +
    '<span><strong>' + stats.genuine + '</strong> genuine deals</span>';
}

function renderDetail(dealId) {
  const deal = DEALS.find((d) => d.id === dealId);
  const view = document.getElementById("deal-detail");
  const grid = document.getElementById("deal-grid");
  const listView = document.getElementById("list-view");
  if (!deal || !view) return false;
  const pct = discountPercent(deal);
  const score = dealScore(deal);
  const saved = savedAmount(deal);
  let compare = "";
  if (deal.group) {
    const others = DEALS.filter((d) => d.group === deal.group);
    if (others.length > 1) {
      const rows = others
        .slice()
        .sort((a, b) => a.sale - b.sale)
        .map((d) => '<tr><td>' + escapeHtml(d.store) + '</td><td>' + formatPrice(d.sale) + '</td><td>' + formatPrice(d.usual) + '</td><td>-' + discountPercent(d) + '%</td><td>' + (d.id === deal.id ? 'This listing' : '<a href="#/deal/' + d.id + '">View</a>') + '</td></tr>')
        .join("");
      compare =
        '<h3>Same product, compared across stores</h3>' +
        '<table class="compare-table"><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Discount</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '<p class="compare-note">Cheapest first. Prices were all checked ' + CHECKED + '.</p>';
    }
  }
  view.innerHTML =
    '<a class="back-link" href="#/">&larr; Back to all deals</a>' +
    '<div class="detail-card"><span class="store-badge">' + escapeHtml(deal.store) + '</span> ' +
    '<span class="cat-badge">' + escapeHtml(deal.cat) + '</span>' +
    '<h2>' + escapeHtml(deal.name) + '</h2>' +
    '<div class="price-row big"><span class="sale">' + formatPrice(deal.sale) + '</span>' +
    '<span class="usual">' + formatPrice(deal.usual) + '</span>' +
    '<span class="off-badge">-' + pct + '%</span></div>' +
    '<p class="save-line">You save ' + formatPrice(saved) + ' off the usual price.</p>' +
    '<p class="verdict ' + verdictClass(deal.verdict) + '">' + escapeHtml(deal.verdict) + ' &middot; Deal score ' + score + '/100</p>' +
    '<p class="evidence">' + escapeHtml(deal.evidence) + '</p>' +
    (deal.code ? '<p class="code-line">Deal note: ' + escapeHtml(deal.code) + '</p>' : '') +
    '<p class="checked-line">Price checked ' + CHECKED + ' &middot; Source: ' + escapeHtml(deal.source) + '</p>' +
    '<p class="how-note">How we check: the builder read this price live at the store or in a deals roundup that names the store. Always confirm the price at checkout; Black Friday prices move fast.</p>' +
    '<a class="shop-btn big" href="' + escapeHtml(deal.url) + '" target="_blank" rel="noopener">View at ' + escapeHtml(deal.store) + ' &rarr;</a></div>' +
    compare;
  if (listView) listView.hidden = true;
  view.hidden = false;
  return true;
}

function showList() {
  const view = document.getElementById("deal-detail");
  const listView = document.getElementById("list-view");
  if (view) { view.hidden = true; view.innerHTML = ""; }
  if (listView) listView.hidden = false;
}
