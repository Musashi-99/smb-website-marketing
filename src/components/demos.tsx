'use client';
import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { track } from './analytics';
import { Check, Cross, Dash } from './icons';

/** The six-step story. Screens are rendered by the server and passed in, in order. */
const STEPS = [
  { title: 'Sale', body: 'A cashier completes an order at the counter.', record: 'Order · payment · receipt' },
  { title: 'Stock movement', body: 'The sale is written to the stock ledger for that branch.', record: 'Movement · Sale' },
  { title: 'Purchase need', body: 'Something runs low. A suggestion or a request says so.', record: 'Requisition' },
  { title: 'Supplier order', body: 'The order is tracked from sent to received, with the amount due.', record: 'Purchase order' },
  { title: 'Goods received', body: 'Each line records quantity ordered, received and rejected.', record: 'Goods receipt' },
  { title: 'Bill matched', body: 'The bill is checked against order and receipt. A mismatch is held for review.', record: 'Vendor invoice' },
];

export function Workflow({ screens }: { screens: ReactNode[] }) {
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const baseId = useId();
  const playing = auto && visible && !reduce && step < STEPS.length - 1;

  // Plays through once, only while on screen. Any interaction hands control to the visitor.
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => s + 1), 3600);
    return () => clearTimeout(t);
  }, [playing, step]);

  // The pinned scroll story on wide screens drives the step directly.
  useEffect(() => {
    const on = (e: Event) => {
      setAuto(false);
      setStep((e as CustomEvent<{ step: number }>).detail.step);
    };
    window.addEventListener('flow:scrub', on);
    return () => window.removeEventListener('flow:scrub', on);
  }, []);

  const choose = (i: number) => {
    setAuto(false);
    setStep(i);
    track('workflow_step', { step: STEPS[i].title });
  };

  return (
    <div className="flow" ref={root}>
      <ol className="flow-steps">
        {STEPS.map((s, i) => (
          <li key={s.title} data-state={i === step ? 'on' : i < step ? 'done' : 'next'}>
            <button type="button" aria-current={i === step ? 'step' : undefined} aria-controls={`${baseId}-screen`} onClick={() => choose(i)}>
              <span className="flow-num">{i + 1}</span>
              <span className="flow-text">
                <strong>{s.title}</strong>
                <span className="flow-body">{s.body}</span>
              </span>
              {i === step && playing && <span className="flow-timer" aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ol>
      <div className="flow-screen" id={`${baseId}-screen`}>
        <p className="flow-record">
          <span>Record created</span> {STEPS[step].record}
        </p>
        {/* Every screen stays mounted and stacked, so each image is already loaded and decoded when its step comes up. */}
        <div className="flow-stack">
          {screens.map((sc, i) => (
            <div key={i} className="flow-pane" data-on={i === step} aria-hidden={i !== step}>{sc}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Illustration of the three-way check, using the values on the demo invoice screen. */
export function ThreeWayMatch() {
  const [fixed, setFixed] = useState(false);
  const rows = [
    { label: 'Quantity', order: '3', receipt: '3', bill: '3', ok: true },
    { label: 'Goods value', order: '$24.00', receipt: '$24.00', bill: '$24.00', ok: true },
    { label: 'Tax', order: '$1.20', receipt: null, bill: fixed ? '$1.20' : '$0.00', ok: fixed },
  ];
  return (
    <div className="match">
      <p className="sim-about"><strong>What this shows.</strong> Before a supplier bill is paid, SMB Ops compares it with what you ordered and what arrived. Try the button to see a mismatch being held, then corrected.</p>
      <table>
        <caption className="sr-only">Comparison of purchase order, goods receipt and supplier bill</caption>
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Check</span></th>
            <th scope="col">Order</th>
            <th scope="col">Receipt</th>
            <th scope="col">Bill</th>
            <th scope="col"><span className="sr-only">Result</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} data-ok={r.ok}>
              <th scope="row">{r.label}</th>
              <td>{r.order}</td>
              <td>{r.receipt ?? <><Dash /><span className="sr-only">not applicable</span></>}</td>
              <td>{r.bill}</td>
              <td>
                {r.ok ? <Check /> : <Cross />}
                <span className="sr-only">{r.ok ? 'agrees' : 'does not agree'}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="match-foot" data-ok={fixed}>
        <p aria-live="polite">
          <strong>{fixed ? 'Matched' : 'Needs review'}</strong>
          {fixed ? ' The bill can be approved for payment.' : ' Tax billed does not agree. Payment waits.'}
        </p>
        <button type="button" className="btn btn-ghost" onClick={() => setFixed((f) => !f)}>
          {fixed ? 'Show the mismatch' : 'Correct the bill'}
        </button>
      </div>
      <p className="demonote">Illustration based on a demonstration invoice.</p>
    </div>
  );
}

/** Same account, two people. Values come from the demo role screens. */
export function RoleSwitcher({ owner, cashier }: { owner: ReactNode; cashier: ReactNode }) {
  const [role, setRole] = useState<'Owner' | 'Cashier'>('Cashier');
  const isOwner = role === 'Owner';
  const abilities = ['See orders', 'Create orders', 'Void an order', 'Issue a refund'];
  return (
    <div className="roles">
      <div className="roles-panel">
        <p className="sim-about"><strong>What this shows.</strong> Every person gets a role that decides what they can do. Switch between Owner and Cashier to compare.</p>
        <div className="seg" role="group" aria-label="Preview access as">
          {(['Owner', 'Cashier'] as const).map((r) => (
            <button key={r} type="button" aria-pressed={role === r} onClick={() => { setRole(r); track('role_preview', { role: r }); }}>
              {r}
            </button>
          ))}
        </div>
        <p className="roles-count" aria-live="polite">
          <strong>{isOwner ? '202' : '35'}</strong> of 202 permissions on
        </p>
        <ul>
          {abilities.map((a, i) => {
            const on = isOwner || i < 2;
            return (
              <li key={a} data-on={on}>
                {on ? <Check /> : <Cross />}
                {a}
                <span className="sr-only">: {on ? 'allowed' : 'not allowed'}</span>
              </li>
            );
          })}
        </ul>
        <p className="demonote">Built-in role defaults. You can change them or add your own roles.</p>
      </div>
      <div className="roles-screen">{isOwner ? owner : cashier}</div>
    </div>
  );
}

const BRANCHES = {
  'MG Road': {
    note: 'Source branch: sees what it is sending.',
    title: 'Outgoing transfers',
    rows: [['TRF-00006', 'Dispatched'], ['TRF-00005', 'Approved'], ['TRF-00004', 'Requested']],
  },
  'Vaishali Nagar': {
    note: 'Destination branch: confirms what arrives.',
    title: 'Incoming transfers',
    rows: [['TRF-00006', 'Ready to receive'], ['TRF-00005', 'Awaiting dispatch'], ['TRF-00004', 'Awaiting approval']],
  },
} as const;

export function BranchSwitcher() {
  const [branch, setBranch] = useState<keyof typeof BRANCHES>('MG Road');
  const b = BRANCHES[branch];
  return (
    <div className="branch">
      <p className="sim-about"><strong>What this shows.</strong> The same transfer looks different at each end. Pick a branch to see its side.</p>
      <div className="seg" role="group" aria-label="Selected branch">
        {(Object.keys(BRANCHES) as (keyof typeof BRANCHES)[]).map((k) => (
          <button key={k} type="button" aria-pressed={branch === k} onClick={() => { setBranch(k); track('branch_preview', { branch: k }); }}>
            {k}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="branch-title">{b.title}</p>
        <ul>
          {b.rows.map(([id, status]) => (
            <li key={id}>
              <code>{id}</code>
              <span>{status}</span>
            </li>
          ))}
        </ul>
        <p className="branch-note">{b.note}</p>
      </div>
      <p className="demonote">Illustration based on demonstration transfers.</p>
    </div>
  );
}
