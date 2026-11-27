// Friday Finds: HTML for each page, built from the deal data. Every value
// is escaped before it goes into the page. The list page shows the top
// picks, the toolbar (search, category, store, discount, sort) and the deal
// grid; a deal page shows one deal in full, with its check and its
// same-product comparison.

import { percentOff, saved, topPicks } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

const VERDICT_LABEL = { "new-low": "New low", strong: "Strong price", routine: "Routine deal" };

export function verdictBadge(d) {
  return `<span class="verdict verdict-${d.verdict}">${VERDICT_LABEL[d.verdict]}</span>`;
}

export function priceLine(d) {
  return `<span class="price">${usd(d.price)}${d.unit ? escape(d.unit) : ""}</span> <s class="was">${usd(d.was)}${d.unit ? escape(d.unit) : ""}</s> <span class="off">${percentOff(d)}% off</span>`;
}

export function dealCard(d) {
  return `<article class="card">
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta"><span class="store">${escape(d.store)}</span> · <span class="cat">${escape(d.category)}</span></p>
  <p class="prices">${priceLine(d)}</p>
  <p class="save">You save ${usd(saved(d))}${d.unit ? " a month" : ""}</p>
  <p>${verdictBadge(d)}</p>
  <p class="why">${escape(d.why)}</p>
  <p class="checked">Checked ${day(d.checked)}</p>
  <p><a class="cta" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function toolbar(deals, f, categories, stores) {
  const opt = (value, label, current) => `<option value="${escape(value)}"${value === current ? " selected" : ""}>${escape(label)}</option>`;
  return `<form class="toolbar" id="toolbar" onsubmit="return false">
  <label>Search <input type="search" id="q" value="${escape(f.query || "")}" placeholder="Try “Dyson” or “TV”"></label>
  <label>Category <select id="category">${opt("all", "All categories", f.category)}${categories.map((c) => opt(c, c, f.category)).join("")}</select></label>
  <label>Store <select id="store">${opt("all", "All stores", f.store)}${stores.map((s) => opt(s, s, f.store)).join("")}</select></label>
  <label>Discount <select id="minOff">${opt("", "Any discount", f.minOff)}${opt("30", "30% off or more", f.minOff)}${opt("40", "40% off or more", f.minOff)}${opt("50", "50% off or more", f.minOff)}</select></label>
  <label>Sort <select id="sort">${opt("best-first", "Best deals first", f.sort)}${opt("biggest-saving", "Biggest saving ($)", f.sort)}${opt("biggest-percent", "Biggest % off", f.sort)}${opt("lowest-price", "Lowest price", f.sort)}${opt("a-to-z", "A to Z", f.sort)}</select></label>
</form>`;
}

export function listPage(deals, shown, f, categories, stores) {
  const picks = topPicks(deals, 6);
  const countLine =
    shown.length === deals.length
      ? `Showing all ${deals.length} deals`
      : `Showing ${shown.length} of ${deals.length} deals`;
  return `<section class="intro">
  <h1>Black Friday, checked deal by deal</h1>
  <p class="lede">44 real deals from Amazon, Walmart, Best Buy, Target and more, each read at its store or in a deals roundup that names the store on 27 November 2026. Every price shows when it was checked, where it was read, and whether it is really a deal.</p>
  <p class="stats"><strong>${deals.length} deals</strong> · <strong>${stores.length} stores</strong> · up to <strong>${Math.max(...deals.map(percentOff))}% off</strong> · checked <strong>27 Nov 2026</strong></p>
</section>
<section class="picks">
  <h2>Top picks — new lows first</h2>
  <div class="grid">${picks.map(dealCard).join("")}</div>
</section>
<section class="all">
  <h2>All deals</h2>
  ${toolbar(deals, f, categories, stores)}
  <p class="count" id="count">${escape(countLine)}</p>
  <div class="grid" id="grid">${shown.length ? shown.map(dealCard).join("") : '<p class="empty">No deal matches. Try a different search or filter.</p>'}</div>
</section>`;
}

export function dealPage(d, all) {
  const others = (d.also || [])
    .map((a) => `<li>${escape(a.store)}: ${usd(a.price)}${d.unit ? escape(d.unit) : ""}</li>`)
    .join("");
  const siblings = all.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 4);
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <h1>${escape(d.title)}</h1>
  <p class="meta"><span class="store">${escape(d.store)}</span> · <span class="cat">${escape(d.category)}</span></p>
  <p class="prices big">${priceLine(d)}</p>
  <p class="save">You save ${usd(saved(d))}${d.unit ? " a month" : ""}</p>
  <p>${verdictBadge(d)} <span class="why">${escape(d.why)}</span></p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}${d.unit ? escape(d.unit) : ""}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}${d.unit ? escape(d.unit) : ""}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off, ${usd(saved(d))} saved</dd>
    <dt>Checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  ${others ? `<h2>Same product elsewhere</h2><ul>${others}</ul>` : ""}
  <p><a class="cta big" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
  <p class="note">Prices change during Black Friday week. Confirm the price at the store before you buy.</p>
</article>
${siblings.length ? `<section class="more"><h2>More in ${escape(d.category)}</h2><div class="grid">${siblings.map(dealCard).join("")}</div></section>` : ""}`;
}

export function missingPage() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
