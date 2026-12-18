import Link from 'next/link';
import { site } from '@/config/site';
import { productLinks, solutionLinks } from '@/content/nav';
import { BrandMark } from './icons';

export function Footer() {
  const columns = [
    { title: 'Product', links: [{ href: '/product/', label: 'Overview' }, { href: '/ai/', label: 'AI features' }, ...productLinks] },
    { title: 'Solutions', links: solutionLinks },
    { title: 'Company', links: [{ href: '/pricing/', label: 'Pricing' }, { href: '/security/', label: 'Security' }, { href: '/faq/', label: 'FAQ' }, { href: '/contact/', label: 'Contact' }] },
    { title: 'Legal', links: [{ href: '/privacy/', label: 'Privacy' }, { href: '/terms/', label: 'Terms' }] },
  ];
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link href="/" className="brand">
              <BrandMark />
              <span>{site.name}</span>
            </Link>
            <p>Sales, stock, purchasing and books in one workspace.</p>
            {site.contactEmail && <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>}
            {site.loginUrl && <a href={site.loginUrl}>Log in</a>}
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="foot-title">{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="foot-end">
          <p>© {new Date().getFullYear()} {site.name}</p>
          {site.social.length > 0 && (
            <ul>
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} rel="noopener noreferrer" target="_blank">{s.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
