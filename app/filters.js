// Friday Finds: search, filter and sort. Pure functions over the deal list,
// so the list view and the counts stay in agreement. A filter state is
// { query, category, store, minOff, sort }.

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saved = (d) => +(d.was - d.price).toFixed(2);

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters(deals, f) {
  const q = (f.query || "").trim().toLowerCase();
  let out = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (f.category && f.category !== "all" && d.category !== f.category) return false;
    if (f.store && f.store !== "all" && d.store !== f.store) return false;
    if (f.minOff && percentOff(d) < f.minOff) return false;
    return true;
  });
  switch (f.sort) {
    case "biggest-saving":
      out = [...out].sort((a, b) => saved(b) - saved(a));
      break;
    case "biggest-percent":
      out = [...out].sort((a, b) => percentOff(b) - percentOff(a));
      break;
    case "lowest-price":
      out = [...out].sort((a, b) => a.price - b.price);
      break;
    case "a-to-z":
      out = [...out].sort((a, b) => a.title.localeCompare(b.title));
      break;
    default: // "best-first": new lows first, then by percent off
      out = [...out].sort((a, b) => {
        const rank = { "new-low": 0, strong: 1, routine: 2 };
        return rank[a.verdict] - rank[b.verdict] || percentOff(b) - percentOff(a);
      });
  }
  return out;
}

export function topPicks(deals, n) {
  const lows = deals.filter((d) => d.verdict === "new-low");
  const rest = applyFilters(deals, { sort: "biggest-percent" });
  const picks = [...lows.sort((a, b) => percentOff(b) - percentOff(a))];
  for (const d of rest) if (!picks.includes(d)) picks.push(d);
  return picks.slice(0, n);
}
