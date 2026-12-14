import type { ReactNode } from 'react';
import { getStarted } from '@/config/cta';
import { site, asset } from '@/config/site';
import { Cta } from './Cta';

export function SectionHead({ eyebrow, title, children, center = false, id }: { id?: string; eyebrow?: string; title: string; children?: ReactNode; center?: boolean }) {
  return (
    <header className={`head${center ? ' head-center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}

export function PageHero({ eyebrow, title, summary, children, actions = true }: { eyebrow: string; title: string; summary: string; children?: ReactNode; actions?: boolean }) {
  return (
    <section className="phero">
      <div className="wrap">
        <div className="phero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{summary}</p>
          {actions && (
            <div className="actions">
              <Cta href={getStarted.href} external={getStarted.external} event="cta_get_started">{getStarted.label}</Cta>
              {getStarted.external && <Cta href="/contact/" variant="secondary" event="cta_contact">Talk to us</Cta>}
            </div>
          )}
        </div>
        {children && <div className="phero-visual">{children}</div>}
      </div>
    </section>
  );
}

export function CtaBand({ title = 'Bring your business operations together.', body = 'Counter, stockroom and books in one connected workspace.' }) {
  return (
    <section className="band">
      <div className="wrap band-inner">
        <h2>{title}</h2>
        <p>{body}</p>
        <div className="actions">
          <Cta href={getStarted.href} external={getStarted.external} event="cta_get_started">{getStarted.label}</Cta>
          {site.demoUrl ? (
            <Cta href={site.demoUrl} external variant="secondary" event="cta_demo">Book a demo</Cta>
          ) : (
            <Cta href="/product/" variant="secondary" event="cta_explore">Explore the platform</Cta>
          )}
        </div>
      </div>
    </section>
  );
}

export const DemoNote = ({ children = 'Product screens show sample demonstration data.' }: { children?: ReactNode }) => (
  <p className="demonote">{children}</p>
);

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  if (!site.url) return null;
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${site.url}${asset(it.path)}` })),
      }}
    />
  );
}
