'use client';
/**
 * "Watch it work" simulations. Each one replays a real SMB Ops behaviour using the sample data seen in the
 * product screenshots. They are illustrations, labelled as such, and every figure shown is sample data.
 *
 * Rules: the finished state is what server HTML, no-JS and reduced-motion visitors get. Playback starts once,
 * only while on screen, and can be replayed. Motion is transform/opacity only.
 */
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { track } from './analytics';
import { Check } from './icons';

/* ───────── engine ───────── */

/** Steps through `durs` (ms to hold each stage). Starts when visible, pauses off-screen, ends on the last stage. */
function useStages(durs: number[], id: string) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const visible = useInView(ref, { amount: 0.4 });
  const last = durs.length - 1;
  const [stage, setStage] = useState(last);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(true);

  // After hydration, rewind to the start so the first view plays. Reduced motion keeps the finished state.
  useLayoutEffect(() => {
    if (reduce) return;
    setStage(0);
    setDone(false);
    setReady(true);
  }, [reduce]);

  const playing = ready && !reduce && visible && !done;
  useEffect(() => {
    if (!playing) return;
    if (stage >= last) {
      setDone(true);
      return;
    }
    const t = setTimeout(() => setStage((s) => s + 1), durs[stage]);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, stage]);

  const replay = useCallback(() => {
    track('sim_replay', { sim: id });
    setStage(0);
    setDone(false);
    setReady(true);
  }, [id]);

  return { ref, stage, replay, finished: stage >= last, reduce: Boolean(reduce) };
}

/** A number that eases to its target. Starts at the target so server HTML and first paint are correct. */
function Num({ to, fmt, dur = 0.8 }: { to: number; fmt: (n: number) => string; dur?: number }) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(to);
  const prev = useRef(to);
  useEffect(() => {
    const from = prev.current;
    prev.current = to;
    if (reduce || from === to) {
      setV(to);
      return;
    }
    const c = animate(from, to, { duration: dur, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    return () => c.stop();
  }, [to, dur, reduce]);
  return <span className="num">{fmt(v)}</span>;
}

const usd = (n: number) => `$${n.toFixed(2)}`;
const inr = (n: number) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const whole = (n: number) => String(Math.round(n));

function Frame({
  title,
  caption,
  stage,
  count,
  onReplay,
  finished,
  children,
  rootRef,
  label,
  about,
}: {
  title: string;
  caption: string;
  stage: number;
  count: number;
  onReplay: () => void;
  finished: boolean;
  children: ReactNode;
  rootRef: RefObject<HTMLDivElement | null>;
  label: string;
  about: string;
}) {
  return (
    <div className="sim" ref={rootRef} data-stage={stage} data-done={finished}>
      <div className="sim-bar">
        <span className="sim-title">{title}</span>
        <span className="sim-tag">Illustration · sample data</span>
      </div>
      <p className="sim-about"><strong>What this shows.</strong> {about}</p>
      <div className="sim-body" role="group" aria-label={label}>{children}</div>
      <div className="sim-foot">
        <p className="sim-cap" role="status" aria-live="polite" key={stage}>
          <span className="sim-step">{Math.min(stage + 1, count)}/{count}</span> {caption}
        </p>
        <button type="button" className="sim-replay" onClick={onReplay} aria-label={`Replay the ${label} illustration`}>
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10a6 6 0 1 0 2-4.5M4 3v3.5h3.5" />
          </svg>
          Replay
        </button>
      </div>
    </div>
  );
}

/* ───────── point of sale ───────── */

const POS_CAP = [
  'A cashier opens the register. The catalog shows what is available at this branch.',
  'Espresso goes onto the order.',
  'Chocolate Cake Slice goes on. Totals update with each line.',
  'Charge: cash taken, change due is worked out for the cashier.',
  'Paid. The receipt is issued and stock for both items drops by one.',
];

export function PosSim() {
  const s = useStages([1100, 1100, 1300, 1900, 0], 'pos');
  const st = s.stage;
  const lines = [
    { n: 'Espresso', p: 4 },
    { n: 'Chocolate Cake Slice', p: 5.43 },
  ].slice(0, Math.min(Math.max(st, 0), 2));
  // Tax is shown at 5%, rounded per order.
  const sub = lines.reduce((a, l) => a + l.p, 0);
  const tax = Math.round(sub * 0.05 * 100) / 100;
  const total = sub + tax;
  const paid = st >= 4;
  const sold = paid ? 1 : 0;
  return (
    <Frame rootRef={s.ref} title="Point of sale" label="point of sale" about="The counter screen. A cashier adds items, sees the total, takes payment and issues a receipt. Stock only drops once the sale is paid." caption={POS_CAP[st]} stage={st} count={5} onReplay={s.replay} finished={s.finished}>
      <div className="pos">
        <ul className="pos-tiles" aria-label="Products">
          <li data-hot={st === 1}>
            <strong>Espresso</strong>
            <span>$4.00</span>
            <small><Num to={420 - (paid ? sold : 0)} fmt={whole} dur={0.5} /> available</small>
          </li>
          <li data-hot={st === 2}>
            <strong>Chocolate Cake Slice</strong>
            <span>$5.43</span>
            <small><Num to={19 - (paid ? sold : 0)} fmt={whole} dur={0.5} /> available</small>
          </li>
          <li data-off="true">
            <strong>Oat Cookie</strong>
            <span>$2.50</span>
            <small>Sold out</small>
          </li>
        </ul>
        <div className="pos-cart">
          <p className="sim-label">Current order</p>
          <ul>
            {lines.map((l) => (
              <li key={l.n} className="pop"><span>{l.n}</span><span>{usd(l.p)}</span></li>
            ))}
            {lines.length === 0 && <li className="empty">No items yet</li>}
          </ul>
          <dl className="pos-tot">
            <div><dt>Subtotal</dt><dd><Num to={sub} fmt={usd} dur={0.45} /></dd></div>
            <div><dt>Tax 5%</dt><dd><Num to={tax} fmt={usd} dur={0.45} /></dd></div>
            <div className="grand"><dt>Total</dt><dd><Num to={total} fmt={usd} dur={0.45} /></dd></div>
          </dl>
          <div className="pos-charge" data-on={st === 3}>Charge {usd(total)}</div>
        </div>
        <div className="pos-end">
        <div className="pos-pay" data-show={st >= 3 && st < 4}>
          <p className="sim-label">Pay · cash</p>
          <dl>
            <div><dt>Tendered</dt><dd>$10.00</dd></div>
            <div><dt>Change due</dt><dd>$0.10</dd></div>
          </dl>
        </div>
        <div className="pos-receipt" data-show={paid} aria-hidden={!paid}>
          <span className="tickmark"><Check /></span>
          <strong>Paid</strong>
          <small>Order ORD-0008 · receipt issued</small>
        </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────── inventory ───────── */

const INV_CAP = [
  'Mutton Rogan Josh starts the day at 25 plates. The reorder point is 8.',
  'Sales through the morning bring it down.',
  'Still selling. The bar nears the reorder mark.',
  'Below the reorder point: it is flagged as low stock.',
  'A reorder suggestion appears, sized from recent usage.',
  'The suggestion becomes a purchase order.',
  'The delivery is received and stock goes back up.',
];
const INV_QTY = [25, 18, 12, 7, 7, 7, 27];

export function InventorySim() {
  const s = useStages([1200, 1200, 1200, 1500, 1500, 1500, 0], 'inventory');
  const st = s.stage;
  const q = INV_QTY[st];
  const low = q < 8;
  return (
    <Frame rootRef={s.ref} title="Inventory · Koramangala" label="inventory" about="How SMB Ops watches stock for you. Each item has a reorder point; when stock falls below it, the item is flagged and a reorder is suggested." caption={INV_CAP[st]} stage={st} count={7} onReplay={s.replay} finished={s.finished}>
      <div className="inv">
        <ul className="inv-rows">
          <li data-low={low}>
            <div className="inv-name">
              <strong>Mutton Rogan Josh</strong>
              <span className="chip" data-on={low} aria-hidden={!low}>Low stock</span>
            </div>
            <div className="inv-qty"><Num to={q} fmt={whole} dur={0.9} /><small>plates</small></div>
            <div className="bar" aria-hidden="true">
              <i style={{ transform: `scaleX(${Math.min(q, 40) / 40})` }} />
              <b style={{ left: `${(8 / 40) * 100}%` }}><em>Reorder at 8</em></b>
            </div>
          </li>
          <li>
            <div className="inv-name"><strong>Chicken Biryani</strong></div>
            <div className="inv-qty"><span className="num">40</span><small>plates</small></div>
            <div className="bar" aria-hidden="true"><i style={{ transform: 'scaleX(1)' }} /><b style={{ left: '20%' }} /></div>
          </li>
        </ul>
        <div className="inv-side">
          <div className="card-s" data-show={st >= 4} aria-hidden={st < 4}>
            <p className="sim-label">Reorder suggestion</p>
            <strong>Mutton Rogan Josh · 20 plates</strong>
            <small>From recent usage and supplier lead time</small>
          </div>
          <div className="card-s" data-show={st >= 5} aria-hidden={st < 5}>
            <p className="sim-label">Purchase order</p>
            <strong>Created · 20 plates</strong>
            <small>{st >= 6 ? 'Received' : 'Awaiting delivery'}</small>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────── purchasing ───────── */

const BUY_CAP = [
  'Requisition REQ-00003: tea is running low.',
  'The request is approved.',
  'It becomes purchase order PO-00001, sent to the supplier.',
  'The delivery arrives. Ordered, received and rejected are recorded line by line.',
  'Goods receipt posted: stock goes up by what was received.',
  'Order, receipt and bill line up. The matched bill can be paid.',
];

export function ProcureSim() {
  const s = useStages([1200, 1200, 1400, 1700, 1500, 0], 'purchasing');
  const st = s.stage;
  return (
    <Frame rootRef={s.ref} title="Purchasing" label="purchasing" about="How buying works from request to payment. Each step creates a record, and the supplier bill is checked against the order and the delivery before it is paid." caption={BUY_CAP[st]} stage={st} count={6} onReplay={s.replay} finished={s.finished}>
      <div className="buy">
        <ol className="buy-track" aria-label="Stages">
          {['Requisition', 'Approved', 'Purchase order', 'Delivery', 'Stock', 'Matched'].map((n, i) => (
            <li key={n} data-state={i < st ? 'done' : i === st ? 'on' : 'next'}><i /> <span>{n}</span></li>
          ))}
        </ol>
        <div className="buy-stage">
          <div className="truck" data-in={st >= 3} aria-hidden="true">
            <svg viewBox="0 0 64 36" width="64" height="36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M2 6h34v20H2zM36 12h14l8 8v6H36z" /><circle cx="14" cy="29" r="4" fill="#fff" /><circle cx="46" cy="29" r="4" fill="#fff" />
            </svg>
          </div>
          <dl className="recv" data-show={st >= 3}>
            <div><dt>Ordered</dt><dd>3</dd></div>
            <div><dt>Received</dt><dd>3</dd></div>
            <div><dt>Rejected</dt><dd>0</dd></div>
          </dl>
          <p className="stockline" data-show={st >= 4}>
            Tea stock <b>+<Num to={st >= 4 ? 3 : 0} fmt={whole} dur={0.7} /></b>
          </p>
        </div>
        <div className="docs" data-match={st >= 5}>
          {['Purchase order', 'Goods receipt', 'Supplier bill'].map((d, i) => (
            <div key={d} className="doc" style={{ ['--i' as string]: i }} data-show={st >= 2 + i}>
              <p className="sim-label">{d}</p>
              <strong>3 × Tea</strong>
              <small>{i === 0 ? 'PO-00001' : i === 1 ? 'Received 3' : 'Bill'}</small>
              <span className="ok" data-on={st >= 5}><Check /> Matched</span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ───────── generic track (approvals, fulfilment, loyalty) ───────── */

export type TrackStage = { label: string; caption: string; sub?: string };

export function TrackSim({ id, title, label, about, stages, block }: { id: string; title: string; label: string; about: string; stages: TrackStage[]; block?: { at: number; text: string } }) {
  const s = useStages(stages.map((_, i) => (i === stages.length - 1 ? 0 : 1500)), id);
  const st = s.stage;
  return (
    <Frame rootRef={s.ref} title={title} label={label} about={about} caption={stages[st].caption} stage={st} count={stages.length} onReplay={s.replay} finished={s.finished}>
      <div className="trk">
        <ol className="trk-line" style={{ ['--n' as string]: stages.length }}>
          {stages.map((g, i) => (
            <li key={g.label} data-state={i < st ? 'done' : i === st ? 'on' : 'next'}>
              <i>{i < st ? <Check /> : i + 1}</i>
              <strong>{g.label}</strong>
              {g.sub && <small>{g.sub}</small>}
            </li>
          ))}
          <span className="trk-fill" style={{ transform: `scaleX(${st / Math.max(stages.length - 1, 1)})` }} aria-hidden="true" />
        </ol>
        {block && (
          <p className="trk-block" data-on={st === block.at} aria-hidden={st !== block.at}>{block.text}</p>
        )}
      </div>
    </Frame>
  );
}

/* ───────── multi-branch transfer ───────── */

const TR_CAP = [
  'Vaishali Nagar runs short, so a transfer is requested from MG Road.',
  'The transfer is approved.',
  'MG Road dispatches. Its stock drops now.',
  'The goods are in transit between branches.',
  'Vaishali Nagar receives. Its stock rises and the transfer closes.',
];

export function TransferSim() {
  const s = useStages([1300, 1300, 1400, 1500, 0], 'transfer');
  const st = s.stage;
  const from = st >= 2 ? 30 : 40;
  const to = st >= 4 ? 22 : 12;
  const status = ['Requested', 'Approved', 'Dispatched', 'In transit', 'Received'][st];
  return (
    <Frame rootRef={s.ref} title="Stock transfer" label="branch stock transfer" about="Moving stock between your own branches. Each branch's count changes at the right step, so both stay accurate." caption={TR_CAP[st]} stage={st} count={5} onReplay={s.replay} finished={s.finished}>
      <div className="xfer">
        <div className="br" data-pulse={st === 2}>
          <p className="sim-label">MG Road</p>
          <div className="br-q"><Num to={from} fmt={whole} dur={0.7} /><small>on hand</small></div>
        </div>
        <div className="lane" aria-hidden="true">
          <span className="packet" data-pos={st >= 3 ? (st >= 4 ? 'end' : 'mid') : st >= 2 ? 'start' : 'hide'}>10</span>
        </div>
        <div className="br" data-pulse={st === 4}>
          <p className="sim-label">Vaishali Nagar</p>
          <div className="br-q"><Num to={to} fmt={whole} dur={0.7} /><small>on hand</small></div>
        </div>
        <p className="xfer-status"><span className="chip" data-on="true">{status}</span> Transfer of 10 sample units</p>
      </div>
    </Frame>
  );
}

/* ───────── analytics ───────── */

const BARS = [38, 52, 44, 61, 57, 72, 66, 80, 74, 90, 84, 96];

export function AnalyticsSim() {
  const s = useStages([700, 0], 'analytics');
  const go = s.stage >= 1;
  return (
    <Frame
      rootRef={s.ref}
      title="Dashboard"
      label="analytics" about="The dashboard reads from the same records as your sales, so revenue, order count and average order value are never typed in twice."
      caption={go ? 'Revenue, orders and average order value are read from the same records.' : 'Figures start empty and fill as orders are read in.'}
      stage={s.stage}
      count={2}
      onReplay={s.replay}
      finished={s.finished}
    >
      <div className="an">
        <dl className="an-kpis">
          <div><dt>Gross revenue</dt><dd><Num to={go ? 29414 : 0} fmt={inr} dur={1.4} /></dd></div>
          <div><dt>Orders</dt><dd><Num to={go ? 35 : 0} fmt={whole} dur={1.2} /></dd></div>
          <div><dt>Average order</dt><dd><Num to={go ? 840.4 : 0} fmt={inr} dur={1.4} /></dd></div>
        </dl>
        <div className="an-bars" aria-hidden="true">
          {BARS.map((h, i) => (
            <i key={i} style={{ height: `${h}%`, transform: go ? 'scaleY(1)' : 'scaleY(0.04)', transitionDelay: go ? `${i * 55}ms` : '0ms' }} />
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ───────── ready-made tracks ───────── */

export const APPROVAL_STAGES: TrackStage[] = [
  { label: 'Requested', caption: 'A staff member raises a purchase request.' },
  { label: 'Manager review', caption: 'A manager reviews it. A person cannot approve their own request.' },
  { label: 'Over the limit', caption: 'It is above the approval limit set for that role, so it goes up a level.' },
  { label: 'Owner approval', caption: 'The owner signs off. The decision is written to the audit log.' },
  { label: 'Approved', caption: 'Approved. It can now become a purchase order.' },
];
export const FULFIL_STAGES: TrackStage[] = [
  { label: 'New', caption: 'An online order arrives from your own storefront through the API.' },
  { label: 'To pack', caption: 'The warehouse sees it in the pack queue.' },
  { label: 'To dispatch', caption: 'Packed, and waiting for the courier or rider.' },
  { label: 'Out for delivery', caption: 'On the way. Cash on delivery is collected by the rider.' },
  { label: 'Closed', caption: 'Delivered and closed. Stock and sales are already in step.' },
];
export const LOYALTY_STAGES: TrackStage[] = [
  { label: 'Bronze', sub: '0 pts', caption: 'Every customer starts at Bronze.' },
  { label: 'Silver', sub: '5,000 · ×1.2', caption: 'Silver from 5,000 points: points earn at 1.2×.' },
  { label: 'Gold', sub: '15,000 · ×1.5', caption: 'Gold from 15,000 points: 1.5×.' },
  { label: 'Platinum', sub: '50,000 · ×2', caption: 'Platinum from 50,000 points: 2×.' },
  { label: 'VIP', sub: '100,000 · ×3', caption: 'VIP from 100,000 points: 3×.' },
];

/* ───────── picker used on the product pages ───────── */

export type SimKind = 'pos' | 'inventory' | 'purchasing' | 'approvals' | 'transfer' | 'analytics' | 'fulfilment' | 'loyalty';

export function Sim({ kind }: { kind: SimKind }) {
  switch (kind) {
    case 'pos': return <PosSim />;
    case 'inventory': return <InventorySim />;
    case 'purchasing': return <ProcureSim />;
    case 'transfer': return <TransferSim />;
    case 'analytics': return <AnalyticsSim />;
    case 'approvals': return <TrackSim id="approvals" title="Purchase approval" label="approval" about="Approval limits keep spending in check. A request goes to a manager, and if it is over the limit it goes up to the owner. Every decision is recorded." stages={APPROVAL_STAGES} block={{ at: 1, text: 'Blocked: you cannot approve your own request' }} />;
    case 'fulfilment': return <TrackSim id="fulfilment" title="Order fulfilment" label="order fulfilment" about="Orders from your own online store arrive through the Storefront API and move across a fulfilment board, from new to closed." stages={FULFIL_STAGES} />;
    case 'loyalty': return <TrackSim id="loyalty" title="Loyalty tiers" label="loyalty tiers" about="Customers move up tiers as they collect points. A higher tier earns points faster. Tier names, thresholds and multipliers shown are the built-in defaults." stages={LOYALTY_STAGES} />;
  }
}

/** Home page: four of the sims behind tabs. Only the active one is mounted, so only it animates. */
const TABS: { kind: SimKind; name: string; line: string }[] = [
  { kind: 'pos', name: 'Sell', line: 'Items, totals, payment, receipt.' },
  { kind: 'inventory', name: 'Stock', line: 'Sales draw stock down. Low stock raises a reorder.' },
  { kind: 'purchasing', name: 'Buy', line: 'Request to delivery to a matched bill.' },
  { kind: 'approvals', name: 'Approve', line: 'Limits and sign-off, on the record.' },
];

export function SimTabs() {
  const [i, setI] = useState(0);
  const base = 'simtab';
  return (
    <div className="simtabs">
      <div role="tablist" aria-label="Choose what to watch" className="simtabs-list">
        {TABS.map((t, n) => (
          <button
            key={t.kind}
            role="tab"
            type="button"
            id={`${base}-${n}`}
            aria-selected={i === n}
            aria-controls={`${base}-panel`}
            tabIndex={i === n ? 0 : -1}
            onClick={() => { setI(n); track('sim_tab', { tab: t.name }); }}
            onKeyDown={(e) => {
              if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
              const next = (n + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length;
              setI(next);
              document.getElementById(`${base}-${next}`)?.focus();
            }}
          >
            <strong>{t.name}</strong>
            <span>{t.line}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${i}`} className="simtabs-panel">
        <Sim key={TABS[i].kind} kind={TABS[i].kind} />
      </div>
    </div>
  );
}
