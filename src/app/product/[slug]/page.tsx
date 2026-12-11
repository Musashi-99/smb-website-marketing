import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, CtaBand, DemoNote, PageHero, SectionHead } from '@/components/blocks';
import { Arrow } from '@/components/icons';
import { Reveal } from '@/components/Reveal';
import { meta } from '@/components/seo';
import { Shot } from '@/components/Shot';
import { products } from '@/content/products';

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = products.find((x) => x.slug === slug);
  if (!page) return {};
  return meta({ title: page.name, description: page.seo, path: `/product/${page.slug}/` });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const related = p.related.map((r) => products.find((x) => x.slug === r)!);

  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Product', path: '/product/' }, { name: p.name, path: `/product/${p.slug}/` }]} />
      <PageHero eyebrow={p.name} title={p.headline} summary={p.summary}>
        <Shot id={p.hero.shot} mobile={p.hero.mobile} priority sizes="(max-width: 1180px) 94vw, 1100px" label={p.name} alt={p.hero.alt} />
        <DemoNote />
      </PageHero>

      <section className="sec">
        <div className="wrap prose-split">
          <div>
            <p className="eyebrow">The problem</p>
            <h2>{p.problem.title}</h2>
            <p className="lead">{p.problem.body}</p>
          </div>
          <div>
            <p className="eyebrow">How SMB Ops handles it</p>
            <p className="big">{p.explanation}</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <SectionHead title="What you can do" />
          <ul className="caps">
            {p.capabilities.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead title="In the product" />
          <div className="rows">
            {p.gallery.map((g) => (
              <Reveal key={g.shot} className="row">
                <div>
                  <h3>{g.title}</h3>
                  <p>{g.body}</p>
                </div>
                <Shot id={g.shot} alt={g.alt} />
              </Reveal>
            ))}
          </div>
          <DemoNote />
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <SectionHead title="How the workflow runs" />
          <ol className="steps">
            {p.steps.map((s, i) => (
              <li key={s.title}>
                <span>{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap prose-split">
          <div>
            <h2 className="h3">Who it is for</h2>
            <ul className="who">
              {p.users.map((u) => (
                <li key={u.who}>
                  <strong>{u.who}</strong>
                  <p>{u.why}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="limits">
            <h2 className="h3">Good to know</h2>
            <ul>
              {p.limits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap related">
          <h2 className="h3">Related</h2>
          <ul>
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/product/${r.slug}/`}>
                  <strong>{r.name}</strong>
                  <span>{r.summary}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
