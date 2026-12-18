'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { getStarted } from '@/config/cta';
import { site } from '@/config/site';
import { productLinks, solutionLinks } from '@/content/nav';
import { Cta } from './Cta';
import { track } from './analytics';
import { BrandMark, Chevron, Cross, Menu } from './icons';

const groups = [
  { id: 'product', label: 'Product', links: productLinks, all: { href: '/product/', label: 'Platform overview' } },
  { id: 'solutions', label: 'Solutions', links: solutionLinks, all: null },
];
const plain = [
  { href: '/ai/', label: 'AI' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/security/', label: 'Security' },
  { href: '/faq/', label: 'FAQ' },
];

export function Header() {
  const path = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const header = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(null);
    setDrawer(false);
  }, [path]);

  // Escape and outside clicks close the desktop menus.
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      header.current?.querySelector<HTMLButtonElement>(`[aria-controls="menu-${open}"]`)?.focus();
      setOpen(null);
    };
    const down = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', down);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', down);
    };
  }, [open]);

  // Mobile drawer: lock the page, keep focus inside, give it back on close.
  useEffect(() => {
    if (!drawer) return;
    const main = [...document.querySelectorAll<HTMLElement>('main, footer')];
    main.forEach((el) => (el.inert = true));
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setDrawer(false);
      burger.current?.focus();
    };
    const wide = window.matchMedia('(min-width: 1040px)');
    const onWide = () => wide.matches && setDrawer(false);
    document.addEventListener('keydown', key);
    wide.addEventListener('change', onWide);
    return () => {
      main.forEach((el) => (el.inert = false));
      document.body.style.overflow = '';
      document.removeEventListener('keydown', key);
      wide.removeEventListener('change', onWide);
    };
  }, [drawer]);

  const current = (href: string) => (path === href || path === href.replace(/\/$/, '') ? 'page' : undefined);

  return (
    <header className="nav" ref={header}>
      <div className="wrap nav-row">
        <Link href="/" className="brand" aria-label={`${site.name} home`} aria-current={current('/')}>
          <BrandMark />
          <span>{site.name}</span>
        </Link>

        <nav className="nav-desktop" aria-label="Main">
          {groups.map((g) => (
            <div
              key={g.id}
              className="nav-group"
              onMouseEnter={() => setOpen(g.id)}
              onMouseLeave={() => setOpen(null)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen((o) => (o === g.id ? null : o))}
            >
              <button type="button" className="nav-link" aria-expanded={open === g.id} aria-controls={`menu-${g.id}`} onClick={(e) => setOpen((o) => (o === g.id && e.detail === 0 ? null : g.id))}>
                {g.label}
                <Chevron />
              </button>
              <AnimatePresence>
                {open === g.id && (
                  <m.div
                    id={`menu-${g.id}`}
                    className={`menu menu-${g.id}`}
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    transition={{ duration: 0.18 }}
                  >
                    <ul>
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} aria-current={current(l.href)} onClick={() => setOpen(null)}>
                            <strong>{l.label}</strong>
                            <span>{l.hint}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {g.all && (
                      <Link className="menu-all" href={g.all.href} onClick={() => setOpen(null)}>
                        {g.all.label} →
                      </Link>
                    )}
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          {plain.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link" aria-current={current(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          {site.loginUrl && (
            <a className="nav-link nav-login" href={site.loginUrl} onClick={() => track('login_click')}>
              Log in
            </a>
          )}
          <Cta href={getStarted.href} external={getStarted.external} event="cta_get_started">
            {getStarted.label}
          </Cta>
          <button
            ref={burger}
            type="button"
            className="burger"
            aria-expanded={drawer}
            aria-controls="drawer"
            aria-label={drawer ? 'Close menu' : 'Open menu'}
            onClick={() => setDrawer((d) => !d)}
          >
            {drawer ? <Cross /> : <Menu />}
          </button>
        </div>
      </div>

      {drawer && (
        <div id="drawer" className="drawer">
          <nav aria-label="Mobile">
            {groups.map((g) => (
              <details key={g.id}>
                <summary>
                  {g.label}
                  <Chevron />
                </summary>
                <ul>
                  {g.all && (
                    <li>
                      <Link href={g.all.href} onClick={() => setDrawer(false)}>{g.all.label}</Link>
                    </li>
                  )}
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} aria-current={current(l.href)} onClick={() => setDrawer(false)}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            {[...plain, { href: '/contact/', label: 'Contact' }].map((l) => (
              <Link key={l.href} href={l.href} aria-current={current(l.href)} onClick={() => setDrawer(false)}>
                {l.label}
              </Link>
            ))}
            {site.loginUrl && <a href={site.loginUrl}>Log in</a>}
          </nav>
        </div>
      )}
    </header>
  );
}
