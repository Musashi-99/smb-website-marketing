import { AiBadge, AiDemoBlock, aiFeatures } from '@/components/ai/AiSection';
import { CtaBand, PageHero } from '@/components/blocks';
import { meta } from '@/components/seo';
import { features } from '@/config/features';

export const metadata = meta({
  title: features.aiLive ? 'AI features' : 'AI features preview',
  description: 'Demand forecasting, price suggestions, smart search, purchase order drafts and a support assistant, shown with sample data.',
  path: '/ai/',
});

export default function Ai() {
  return (
    <>
      <PageHero eyebrow="AI assistance" title="Less guessing about what to buy and charge." summary="Five assistants that work from your own sales and stock. You approve what they suggest." actions={false} />
      <section className="sec sec-tight">
        <div className="wrap">
          <AiBadge />
          {aiFeatures.map((f) => (
            <AiDemoBlock key={f.id} id={f.id} />
          ))}
        </div>
      </section>
      <CtaBand title="Which of these would help you most?" body="Tell us how your business runs today." />
    </>
  );
}
