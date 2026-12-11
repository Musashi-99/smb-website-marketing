type P = { className?: string };
const base = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };

export const Arrow = (p: P) => <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const Chevron = (p: P) => <svg {...base} width={14} height={14} {...p}><path d="M6 9l6 6 6-6" /></svg>;
export const Check = (p: P) => <svg {...base} {...p}><path d="M20 6L9 17l-5-5" /></svg>;
export const Cross = (p: P) => <svg {...base} {...p}><path d="M18 6L6 18M6 6l12 12" /></svg>;
export const Menu = (p: P) => <svg {...base} width={22} height={22} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
export const Dash = (p: P) => <svg {...base} {...p}><path d="M6 12h12" /></svg>;

/** Temporary, original mark: three offset lines (counter, stock, books) stepping into place.
 *  Not a registered logo. Replace this component and app/icon.svg when a brand exists. */
export const BrandMark = () => (
  <svg className="brandmark" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
    <rect width="28" height="28" rx="8" fill="#0E0E10" />
    <rect x="6" y="7" width="12" height="3.4" rx="1.7" fill="#F97316" />
    <rect x="8" y="12.3" width="12" height="3.4" rx="1.7" fill="#FFFFFF" />
    <rect x="10" y="17.6" width="12" height="3.4" rx="1.7" fill="#F59E0B" />
  </svg>
);
