import Link from 'next/link';
import { Breadcrumbs, CtaBand, DemoNote, PageHero, SectionHead } from '@/components/blocks';
import { Arrow } from '@/components/icons';
import { Reveal } from '@/components/Reveal';
import { meta } from '@/components/seo';
import { Shot } from '@/components/Shot';
import { products } from '@/content/products';

export const metadata = meta({
  title: 'Platform overview',
  description: 'Point of sale, inventory, purchasing, roles, branches, reporting, loyalty and a storefront API in one workspace.',
  path: '/product/',
});

export default function Product() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Product', path: '/product/' }]} />
      <PageHero eyebrow="Platform" title="One workspace for the whole trading day." summary="Sell, keep stock, buy, pay and report without copying figures between tools.">
        <Shot id="dashboard" priority sizes="(max-width: 1180px) 94vw, 1100px" label="Dashboard" alt="SMB Ops dashboard with today's revenue and orders" />
        <DemoNote />
      </PageHero>
      <section className="sec">
        <div className="wrap">
          <SectionHead title="Choose where to start">Each area works with the others from the first sale.</SectionHead>
          <ul className="index">
            {products.map((p, i) => (
              <li key={p.slug}>
                <Reveal>
                  <Link href={`/product/${p.slug}/`}>
                    <span className="index-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="index-text">
                      <strong>{p.name}</strong>
                      <span>{p.summary}</span>
                    </span>
                    <Arrow />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
