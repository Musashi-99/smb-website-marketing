'use client';
import Link from 'next/link';
import { useState } from 'react';
import { items } from '@/content/aiSample';
import { faqs } from '@/content/faqs';
import { answer, daysOfCover, draftOrders, forecast, search, suggestPrice } from '@/lib/ai';

const money = (n: number) => `$${n.toFixed(2)}`;

function ItemPicker({ value, onChange }: { value: number; onChange: (i: number) => void }) {
  return (
    <label className="ai-field">
      <span>Product</span>
      <select value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {items.map((it, i) => (
          <option key={it.name} value={i}>{it.name}</option>
        ))}
      </select>
    </label>
  );
}

export function ForecastDemo() {
  const [n, setN] = useState(0);
  const item = items[n];
  const next = forecast(item.weekly);
  const all = [...item.weekly, ...next];
  const max = Math.max(...all, 1);
  const cover = daysOfCover(item);
  const weekName = (i: number) => (i < item.weekly.length ? `Week ${i + 1}` : `Forecast week ${i - item.weekly.length + 1}`);
  return (
    <div className="ai-card">
      <ItemPicker value={n} onChange={setN} />
      <p className="ai-key"><i />Sold <i data-next />Forecast</p>
      <ol className="ai-bars" aria-label={`Weekly units of ${item.name}: 8 weeks sold, 4 weeks forecast`}>
        {all.map((v, i) => (
          <li key={i} data-next={i >= item.weekly.length || undefined} title={`${weekName(i)}: ${v} units`}>
            <span className="sr-only">{weekName(i)}: {v} units</span>
            <b aria-hidden="true">{v}</b>
            <i aria-hidden="true" style={{ height: `${(v / max) * 100}%` }} />
          </li>
        ))}
      </ol>
      <p className="ai-result" role="status">
        Next 4 weeks: <strong>{next.reduce((a, b) => a + b, 0)} units</strong>. Stock of {item.stock} lasts{' '}
        <strong>{cover === null ? 'indefinitely' : `about ${cover} days`}</strong>; supplier lead time is {item.leadDays} days.
      </p>
    </div>
  );
}

export function PriceDemo() {
  const [n, setN] = useState(0);
  const [elasticity, setElasticity] = useState(1.5);
  const item = items[n];
  const { now, best, margin } = suggestPrice(item, elasticity);
  return (
    <div className="ai-card">
      <ItemPicker value={n} onChange={setN} />
      <label className="ai-field">
        <span>Price sensitivity of buyers: {elasticity.toFixed(1)}</span>
        <input type="range" min={0.5} max={4} step={0.1} value={elasticity} onChange={(e) => setElasticity(Number(e.target.value))} />
      </label>
      <dl className="ai-stats" aria-live="polite">
        <div><dt>Today</dt><dd>{money(now.price)}</dd><dd>{now.units} a week · {money(now.profit)} profit</dd></div>
        <div data-best><dt>Suggested</dt><dd>{money(best.price)}</dd><dd>{best.units} a week · {money(best.profit)} profit</dd></div>
        <div><dt>Margin</dt><dd>{Math.round(margin * 100)}%</dd><dd>Cost {money(item.cost)}</dd></div>
      </dl>
      <p className="ai-result">An estimate from the sensitivity you set, limited to 15% either way. You decide the price.</p>
    </div>
  );
}

export function SearchDemo() {
  const [q, setQ] = useState('low stock');
  const found = search(items, q);
  return (
    <div className="ai-card">
      <label className="ai-field">
        <span>Search in plain words</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try: low dairy, under 3, coffe" />
      </label>
      <div className="ai-chips">
        {['low stock', 'dairy under 3', 'coffe', 'bakery over 3'].map((s) => (
          <button key={s} type="button" onClick={() => setQ(s)}>{s}</button>
        ))}
      </div>
      <p className="ai-result" role="status">{found.length} of {items.length} products</p>
      <ul className="ai-list">
        {found.map((i) => (
          <li key={i.name}>
            <span><strong>{i.name}</strong>{i.category} · {i.supplier}</span>
            <span>{money(i.price)} · {i.stock} in stock{i.stock <= i.reorderAt && <em>Low</em>}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AutoPoDemo() {
  const [cover, setCover] = useState(14);
  const [approved, setApproved] = useState<string[]>([]);
  const orders = draftOrders(items, cover);
  return (
    <div className="ai-card">
      <label className="ai-field">
        <span>Days of stock to cover after delivery: {cover}</span>
        <input type="range" min={7} max={30} value={cover} onChange={(e) => { setCover(Number(e.target.value)); setApproved([]); }} />
      </label>
      {orders.map((o) => {
        const done = approved.includes(o.supplier);
        return (
          <div className="ai-po" key={o.supplier}>
            <p><strong>{o.supplier}</strong><em data-done={done || undefined}>{done ? 'Approved' : 'Draft'}</em></p>
            <table>
              <thead><tr><th scope="col">Item</th><th scope="col">Qty</th><th scope="col">Amount</th></tr></thead>
              <tbody>
                {o.lines.map((l) => (
                  <tr key={l.name}><th scope="row">{l.name}</th><td>{l.qty}</td><td>{money(l.qty * l.cost)}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="ai-po-foot">
              <span>Total {money(o.lines.reduce((t, l) => t + l.qty * l.cost, 0))}</span>
              <button type="button" className="btn btn-secondary" disabled={done} onClick={() => setApproved((a) => [...a, o.supplier])}>
                Approve draft
              </button>
            </div>
          </div>
        );
      })}
      <p className="ai-result" role="status">
        {orders.length} draft{orders.length === 1 ? '' : 's'}. Nothing is sent without approval, and this demo sends nothing.
      </p>
    </div>
  );
}

export function SupportDemo() {
  const [log, setLog] = useState<{ q: string; a: string | null; topic?: string }[]>([]);
  const [text, setText] = useState('');
  const ask = (q: string) => {
    if (!q.trim()) return;
    const hit = answer(faqs, q);
    setLog((l) => [...l, { q: q.trim(), a: hit?.[1] ?? null, topic: hit?.[0] }]);
    setText('');
  };
  return (
    <div className="ai-card">
      <div className="ai-chat" role="log" aria-label="Support conversation" tabIndex={0}>
        <p className="ai-bot">Ask about branches, imports, devices, offline use, payments or accounting.</p>
        {log.map((m, i) => (
          <div key={i}>
            <p className="ai-me">{m.q}</p>
            <p className="ai-bot">
              {m.a ?? <>I do not have a published answer for that. <Link href="/contact/">Ask a person</Link>.</>}
              {m.topic && <small>From the FAQ: {m.topic}</small>}
            </p>
          </div>
        ))}
      </div>
      <div className="ai-chips">
        {['Does it work offline?', 'Can I import products?', 'Card payments?'].map((s) => (
          <button key={s} type="button" onClick={() => ask(s)}>{s}</button>
        ))}
      </div>
      <form className="ai-ask" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
        <input aria-label="Your question" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a question" />
        <button type="submit" className="btn btn-primary">Ask</button>
      </form>
    </div>
  );
}
