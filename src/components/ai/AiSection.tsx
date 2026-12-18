import Link from 'next/link';
import { SectionHead } from '@/components/blocks';
import { Arrow } from '@/components/icons';
import { features } from '@/config/features';
import { AutoPoDemo, ForecastDemo, PriceDemo, SearchDemo, SupportDemo } from './AiDemos';

export const aiFeatures = [
  { id: 'forecast', title: 'Demand forecasting', line: 'See what is likely to sell and when stock runs out.', Demo: ForecastDemo, pages: ['inventory', 'reports-and-accounting'] },
  { id: 'price', title: 'Price suggestions', line: 'Compare profit at different prices before you change one.', Demo: PriceDemo, pages: ['point-of-sale'] },
  { id: 'search', title: 'Smart search', line: 'Find products by typing what you mean, typos included.', Demo: SearchDemo, pages: ['point-of-sale', 'online-selling'] },
  { id: 'auto-po', title: 'Automatic purchase order drafts', line: 'Forecast demand becomes draft orders by supplier, waiting for approval.', Demo: AutoPoDemo, pages: ['purchasing', 'inventory'] },
  { id: 'support', title: 'Customer service assistant', line: 'Answers from published help, and hands over to a person when unsure.', Demo: SupportDemo, pages: ['loyalty', 'online-selling'] },
];

export function AiBadge() {
  if (features.aiLive) return null;
  return <p className="ai-badge">Preview of planned features · sample data · not yet in the product</p>;
}

export function AiDemoBlock({ id }: { id: string }) {
  const { title, line, Demo } = aiFeatures.find((f) => f.id === id)!;
  return (
    <div className="ai-block" id={id}>
      <div>
        <h3>{title}</h3>
        <p>{line}</p>
      </div>
      <Demo />
    </div>
  );
}

/** The previews that belong on one product page. */
export function AiSection({ page }: { page: string }) {
  const list = aiFeatures.filter((f) => f.pages.includes(page));
  if (!list.length) return null;
  return (
    <section className="sec tint">
      <div className="wrap">
        <SectionHead title={features.aiLive ? 'AI assistance' : 'Coming with AI assistance'} />
        <AiBadge />
        {list.map((f) => (
          <AiDemoBlock key={f.id} id={f.id} />
        ))}
      </div>
    </section>
  );
}

export function AiTeaser() {
  return (
    <section className="sec" aria-labelledby="ai">
      <div className="wrap">
        <SectionHead center id="ai" title={features.aiLive ? 'AI that helps run the day.' : 'AI assistance, on the way.'}>
          Forecasting, pricing, search, purchase order drafts and customer service. Try each one with sample data.
        </SectionHead>
        <AiBadge />
        <ul className="more">
          {aiFeatures.map((f) => (
            <li key={f.id}>
              <Link href={`/ai/#${f.id}`}>
                <strong>{f.title}</strong>
                <p>{f.line}</p>
                <span className="ai-try">Try it <Arrow /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
