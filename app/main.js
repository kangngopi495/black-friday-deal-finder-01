// DealHound boot: wires the search box, category chips, store and discount
// pickers, the genuine-only switch and the sort picker to the filter state,
// reads preset filters from the page address, and routes between the deal
// list and a single-deal detail view.

function readPresetFilters() {
  const params = new URLSearchParams(window.location.search);
  const search = params.get("search");
  const category = params.get("category");
  const store = params.get("store");
  const minDiscount = params.get("minDiscount");
  const genuine = params.get("genuine");
  const sort = params.get("sort");
  if (search) FILTER_STATE.search = search;
  if (category) FILTER_STATE.category = category;
  if (store) FILTER_STATE.store = store;
  if (minDiscount) FILTER_STATE.minDiscount = Number(minDiscount) || 0;
  if (genuine === "1") FILTER_STATE.genuineOnly = true;
  if (sort) FILTER_STATE.sort = sort;
}

function syncControls() {
  const search = document.getElementById("search-box");
  const store = document.getElementById("store-select");
  const minDiscount = document.getElementById("discount-select");
  const genuine = document.getElementById("genuine-toggle");
  const sort = document.getElementById("sort-select");
  if (search) search.value = FILTER_STATE.search;
  if (store) store.value = FILTER_STATE.store;
  if (minDiscount) minDiscount.value = String(FILTER_STATE.minDiscount);
  if (genuine) genuine.checked = FILTER_STATE.genuineOnly;
  if (sort) sort.value = FILTER_STATE.sort;
  const chips = document.querySelectorAll(".cat-chip");
  chips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === FILTER_STATE.category);
  });
}

function buildControls() {
  const storeSelect = document.getElementById("store-select");
  if (storeSelect) {
    for (const store of storeList()) {
      const option = document.createElement("option");
      option.value = store;
      option.textContent = store;
      storeSelect.appendChild(option);
    }
  }
  const chipRow = document.getElementById("category-chips");
  if (chipRow) {
    const all = document.createElement("button");
    all.type = "button";
    all.className = "cat-chip";
    all.dataset.category = "All";
    all.textContent = "All categories";
    chipRow.appendChild(all);
    for (const cat of categoryList()) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "cat-chip";
      chip.dataset.category = cat;
      chip.textContent = cat;
      chipRow.appendChild(chip);
    }
    chipRow.addEventListener("click", (event) => {
      const chip = event.target.closest(".cat-chip");
      if (!chip) return;
      FILTER_STATE.category = chip.dataset.category;
      syncControls();
      renderGrid();
    });
  }
}

function bindControls() {
  const search = document.getElementById("search-box");
  const store = document.getElementById("store-select");
  const minDiscount = document.getElementById("discount-select");
  const genuine = document.getElementById("genuine-toggle");
  const sort = document.getElementById("sort-select");
  if (search) {
    search.addEventListener("input", () => {
      FILTER_STATE.search = search.value.trim();
      renderGrid();
    });
  }
  if (store) {
    store.addEventListener("change", () => {
      FILTER_STATE.store = store.value;
      renderGrid();
    });
  }
  if (minDiscount) {
    minDiscount.addEventListener("change", () => {
      FILTER_STATE.minDiscount = Number(minDiscount.value) || 0;
      renderGrid();
    });
  }
  if (genuine) {
    genuine.addEventListener("change", () => {
      FILTER_STATE.genuineOnly = genuine.checked;
      renderGrid();
    });
  }
  if (sort) {
    sort.addEventListener("change", () => {
      FILTER_STATE.sort = sort.value;
      renderGrid();
    });
  }
}

function route() {
  const hash = window.location.hash || "";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match && renderDetail(match[1])) {
    window.scrollTo(0, 0);
    return;
  }
  showList();
  renderGrid();
}

function bootDealHound() {
  readPresetFilters();
  buildControls();
  bindControls();
  syncControls();
  renderStats();
  renderGrid();
  window.addEventListener("hashchange", route);
  route();
}

document.addEventListener("DOMContentLoaded", bootDealHound);
