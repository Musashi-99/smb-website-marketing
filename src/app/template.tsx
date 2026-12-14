'use client';
import { useEffect, useRef, type ReactNode } from 'react';

let firstLoad = true;

/** Route changes ease the new page in. The first load is left alone so nothing delays first paint. */
export default function Template({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (firstLoad) {
      firstLoad = false;
      return;
    }
    ref.current?.classList.add('page-in');
  }, []);
  return <div ref={ref}>{children}</div>;
}
