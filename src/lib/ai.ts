/** Small, deterministic logic behind the AI previews. Runs in the browser on sample data. */

export type Item = {
  name: string;
  category: string;
  supplier: string;
  price: number;
  cost: number;
  stock: number;
  onOrder: number;
  reorderAt: number;
  leadDays: number;
  /** Units sold per week, oldest first. */
  weekly: number[];
};

/** Least-squares trend through the weekly sales, projected forward. */
export function forecast(history: number[], weeks = 4): number[] {
  const n = history.length;
  const meanX = (n - 1) / 2;
  const meanY = history.reduce((a, b) => a + b, 0) / n;
  let top = 0;
  let bottom = 0;
  history.forEach((y, x) => {
    top += (x - meanX) * (y - meanY);
    bottom += (x - meanX) ** 2;
  });
  const slope = bottom ? top / bottom : 0;
  return Array.from({ length: weeks }, (_, i) => Math.max(0, Math.round(meanY + slope * (n + i - meanX))));
}

/** Days until stock is used up at next week's forecast rate. null when nothing is expected to sell. */
export function daysOfCover(item: Item): number | null {
  const daily = forecast(item.weekly, 1)[0] / 7;
  return daily ? Math.floor(item.stock / daily) : null;
}

/**
 * Profit-maximising price within ±15% of today, assuming demand moves `elasticity` percent
 * for every 1% change in price.
 */
export function suggestPrice(item: Item, elasticity: number) {
  const units = forecast(item.weekly, 1)[0];
  const at = (price: number) => {
    const sold = Math.max(0, units * (1 - elasticity * (price / item.price - 1)));
    return { price, units: Math.round(sold), profit: (price - item.cost) * sold };
  };
  const now = at(item.price);
  let best = now;
  for (let pct = -15; pct <= 15; pct++) {
    const c = at(Math.round(item.price * (1 + pct / 100) * 20) / 20);
    if (c.profit > best.profit + 0.005) best = c;
  }
  return { now, best, margin: (best.price - item.cost) / best.price };
}

/** One edit (or a swap of neighbours) apart, so "coffe" and "cofee" still find coffee. */
function near(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (a[i] === b[i]) i++;
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    a.slice(i) === b.slice(i + 1) ||
    a.slice(i + 1) === b.slice(i) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  );
}

const STOP = new Set(['a', 'an', 'the', 'show', 'me', 'find', 'items', 'item', 'products', 'with', 'from', 'and', 'of', 'in', 'is', 'are']);

/** Plain-language product search: "low stock dairy", "under 3", "coffe". */
export function search(items: Item[], query: string): Item[] {
  let q = query.toLowerCase().replace(/[$,?]/g, ' ');
  const tests: ((i: Item) => boolean)[] = [];
  const take = (re: RegExp, make: (m: RegExpMatchArray) => (i: Item) => boolean) => {
    const m = q.match(re);
    if (!m) return;
    tests.push(make(m));
    q = q.replace(re, ' ');
  };
  take(/\b(?:low stock|running low|low|reorder)\b/, () => (i) => i.stock <= i.reorderAt);
  take(/\b(?:under|below|less than|cheaper than)\s+(\d+(?:\.\d+)?)/, (m) => (i) => i.price < Number(m[1]));
  take(/\b(?:over|above|more than)\s+(\d+(?:\.\d+)?)/, (m) => (i) => i.price > Number(m[1]));
  const words = q.split(/\s+/).filter((w) => w && !STOP.has(w));
  return items.filter((i) => {
    const hay = `${i.name} ${i.category} ${i.supplier}`.toLowerCase().split(/\s+/);
    return tests.every((t) => t(i)) && words.every((w) => hay.some((h) => h.startsWith(w) || (w.length > 3 && near(w, h))));
  });
}

export type PoLine = { name: string; qty: number; cost: number };

/**
 * Draft orders for items whose stock plus open orders will not cover forecast demand
 * over the lead time and `coverDays` after it. One draft per supplier.
 */
export function draftOrders(items: Item[], coverDays: number): { supplier: string; lines: PoLine[] }[] {
  const bySupplier = new Map<string, PoLine[]>();
  for (const i of items) {
    const daily = forecast(i.weekly, 1)[0] / 7;
    const need = Math.ceil(daily * (i.leadDays + coverDays) + i.reorderAt);
    const qty = need - i.stock - i.onOrder;
    if (qty <= 0 || i.stock + i.onOrder > i.reorderAt + daily * i.leadDays) continue;
    bySupplier.set(i.supplier, [...(bySupplier.get(i.supplier) ?? []), { name: i.name, qty, cost: i.cost }]);
  }
  return [...bySupplier].map(([supplier, lines]) => ({ supplier, lines }));
}

/** Best matching published answer, or null so the assistant hands over to a person. */
export function answer(faqs: [string, string][], question: string): [string, string] | null {
  const tokens = (s: string) =>
    s.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2 && !STOP.has(w) && !ASK.has(w)).map((w) => w.replace(/(ing|es|s)$/, ''));
  const asked = tokens(question);
  let best: [string, string] | null = null;
  let score = 1;
  for (const f of faqs) {
    const inQ = new Set(tokens(f[0]));
    const inA = new Set(tokens(f[1]));
    const s = asked.reduce((n, w) => n + (inQ.has(w) ? 2 : inA.has(w) ? 1 : 0), 0);
    if (s > score) [best, score] = [f, s];
  }
  return best;
}

const ASK = new Set(['can', 'does', 'you', 'your', 'how', 'what', 'which', 'who', 'have', 'get', 'run', 'for', 'work', 'its', 'there', 'support']);
