'use client';
import { LazyMotion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Framer Motion's animation features load after the visitor first interacts (or after a few seconds), so they
 * never compete with the first paint. Nothing that uses `m` needs them before then.
 */
const features = () =>
  new Promise<void>((resolve) => {
    const evs = ['scroll', 'pointermove', 'touchstart', 'keydown'] as const;
    const done = () => {
      evs.forEach((e) => window.removeEventListener(e, done));
      clearTimeout(t);
      resolve();
    };
    const t = setTimeout(done, 3500);
    evs.forEach((e) => window.addEventListener(e, done, { passive: true, once: true }));
  }).then(() => import('./motion-features').then((m) => m.default));

export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={features} strict>{children}</LazyMotion>;
}
