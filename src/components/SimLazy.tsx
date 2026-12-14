'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { SimKind } from './sims';

const Sim = dynamic(() => import('./sims').then((m) => m.Sim));
const SimTabs = dynamic(() => import('./sims').then((m) => m.SimTabs), { ssr: false });

/** Product pages: the simulation is server-rendered in its finished state, so it reads without JavaScript. */
export function WatchSim({ kind }: { kind: SimKind }) {
  return <div className="sim-slot"><Sim kind={kind} /></div>;
}

/** Home page: the tabbed set loads only when it is about to scroll into view, keeping the first load light. */
export function WatchTabs() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => e[0].isIntersecting && (setNear(true), io.disconnect()), { rootMargin: '900px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="sim-slot" ref={ref}>
      {near ? <SimTabs /> : <noscript><p className="demonote">These illustrations need JavaScript. The same flows are described on each product page.</p></noscript>}
    </div>
  );
}
