// Friday Finds: routing and the toolbar. Hash routes:
//
//   #/            the board: top picks, toolbar, all deals
//   #/deal/<id>   one deal, in full
//
// The toolbar re-renders only the deal grid and the count, so a search or
// a filter answers at once. window.__shotReady is false while a page
// renders and true once it is on screen, so a screenshot script knows when
// to capture.

import { deals } from "./data.js";
import { applyFilters, categoriesOf, storesOf } from "./filters.js";
import { dealCard, dealPage, listPage, missingPage } from "./views.js";

const app = document.getElementById("app");
const categories = categoriesOf(deals);
const stores = storesOf(deals);

let filter = { query: "", category: "all", store: "all", minOff: "", sort: "best-first" };

function currentShown() {
  return applyFilters(deals, filter);
}

function rerenderGrid() {
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  if (!grid || !count) return;
  const shown = currentShown();
  grid.innerHTML = shown.length
    ? shown.map(dealCard).join("")
    : '<p class="empty">No deal matches. Try a different search or filter.</p>';
  count.textContent =
    shown.length === deals.length
      ? `Showing all ${deals.length} deals`
      : `Showing ${shown.length} of ${deals.length} deals`;
}

function wireToolbar() {
  const q = document.getElementById("q");
  const category = document.getElementById("category");
  const store = document.getElementById("store");
  const minOff = document.getElementById("minOff");
  const sort = document.getElementById("sort");
  if (!q) return;
  q.addEventListener("input", () => {
    filter.query = q.value;
    rerenderGrid();
  });
  category.addEventListener("change", () => {
    filter.category = category.value;
    rerenderGrid();
  });
  store.addEventListener("change", () => {
    filter.store = store.value;
    rerenderGrid();
  });
  minOff.addEventListener("change", () => {
    filter.minOff = minOff.value === "" ? "" : Number(minOff.value);
    rerenderGrid();
  });
  sort.addEventListener("change", () => {
    filter.sort = sort.value;
    rerenderGrid();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Friday Finds`;
    app.innerHTML = found ? dealPage(found, deals) : missingPage();
  } else {
    document.title = "Friday Finds — Black Friday deals, checked";
    app.innerHTML = listPage(deals, currentShown(), filter, categories, stores);
    wireToolbar();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
