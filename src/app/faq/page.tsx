import { CtaBand, JsonLd, PageHero } from '@/components/blocks';
import { meta } from '@/components/seo';
import { faqs } from '@/content/faqs';

export const metadata = meta({
  title: 'FAQ',
  description: 'Branches, product import, devices, offline use, payments, accounting export, permissions, online selling, data and support.',
  path: '/faq/',
});

export default function Faq() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        }}
      />
      <PageHero eyebrow="FAQ" title="Straight answers before you start." summary="Including the things the product does not do." actions={false} />
      <section className="sec sec-tight">
        <div className="wrap narrow">
          {faqs.map(([q, a]) => (
            <details className="faq" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <CtaBand title="Still have a question?" body="Tell us how your business runs today." />
    </>
  );
}
