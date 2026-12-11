import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, CtaBand, DemoNote, PageHero, SectionHead } from '@/components/blocks';
import { Arrow } from '@/components/icons';
import { Reveal } from '@/components/Reveal';
import { meta } from '@/components/seo';
import { Shot } from '@/components/Shot';
import { industries } from '@/content/industries';
import { products } from '@/content/products';

export const dynamicParams = false;
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  if (!i) return {};
  return meta({ title: `SMBOps for ${i.name.toLowerCase()}`, description: i.seo, path: `/for/${i.slug}/` });
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  if (!i) notFound();

  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: i.name, path: `/for/${i.slug}/` }]} />
      <PageHero eyebrow={i.name} title={i.headline} summary={i.summary}>
        <Shot id={i.hero.shot} priority sizes="(max-width: 1180px) 94vw, 1100px" alt={i.hero.alt} />
        <DemoNote />
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <SectionHead title="The daily friction, and what helps" />
          <ul className="pairs">
            {i.challenges.map((c) => (
              <li key={c.challenge}>
                <h3>{c.challenge}</h3>
                <p>{c.answer}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split">
          <div className="pillar-head">
            <h2>{i.spotlight.title}</h2>
            <p className="lead">{i.spotlight.body}</p>
            <h3 className="h4">A day with SMB Ops</h3>
            <ol className="day">
              {i.day.map((d) => (
                <li key={d.time}>
                  <b>{d.time}</b>
                  <span>{d.what}</span>
                </li>
              ))}
            </ol>
          </div>
          <Reveal>
            <Shot id={i.spotlight.shot} alt={i.spotlight.alt} />
            <DemoNote />
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap prose-split">
          <div className="limits">
            <h2 className="h3">Check before you choose</h2>
            <ul>
              {i.limits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
          <div className="related">
            <h2 className="h3">Look closer</h2>
            <ul className="related-col">
              {i.products.map((slug) => {
                const p = products.find((x) => x.slug === slug)!;
                return (
                  <li key={slug}>
                    <Link href={`/product/${slug}/`}>
                      <strong>{p.name}</strong>
                      <span>{p.summary}</span>
                      <Arrow />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
