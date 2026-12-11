/** Conversion events. Does nothing until an analytics tool is configured and loaded. */
export function track(event: string, props: Record<string, string> = {}) {
  if (typeof window === 'undefined') return;
  const w = window as Window & { plausible?: (e: string, o?: object) => void; dataLayer?: object[] };
  w.plausible?.(event, { props });
  w.dataLayer?.push({ event, ...props });
}
