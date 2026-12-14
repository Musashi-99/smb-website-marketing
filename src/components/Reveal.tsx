'use client';
import { animate, inView } from 'framer-motion';
import { useEffect, useRef, type ReactNode } from 'react';

/** Progressive enhancement: content is visible in the HTML; only below-the-fold blocks animate in. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    return inView(
      el,
      () => {
        // Hand the element back to the stylesheet when done, so no stale transform or layer is left behind.
        animate(el, { opacity: 1, transform: 'translateY(0px)' }, { duration: 0.6, ease: [0.22, 1, 0.36, 1] }).then(() => {
          el.style.removeProperty('opacity');
          el.style.removeProperty('transform');
        });
      },
      { amount: 0.08 },
    );
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
