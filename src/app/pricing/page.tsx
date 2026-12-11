import { CtaBand, PageHero } from '@/components/blocks';
import { Cta } from '@/components/Cta';
import { Check } from '@/components/icons';
import { meta } from '@/components/seo';
import { getStarted } from '@/config/cta';
import { pricing } from '@/config/pricing';

export const metadata = meta({
  title: 'Pricing',
  description: 'SMBOps has four plans: Free, Basic, Pro and Enterprise. Ask for current prices and limits.',
  path: '/pricing/',
});

const money = (n: number) =>
  new Intl.NumberFormat('en', { style: 'currency', currency: pricing.currency ?? 'USD', maximumFractionDigits: 0 }).format(n);

const included = [
  'Point of sale with register sessions',
  'Inventory, stock counts and wastage',
  'Purchasing and supplier invoices',
  'Customers and loyalty',
  'Roles and audit log',
  'Dashboard and reports',
];

export default function Pricing() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Four plans, from a single counter upward."
        summary={pricing.confirmed ? 'Pick the plan that matches the size of your operation.' : 'Prices and plan limits are being finalised. Tell us about your business and we will confirm what applies to you.'}
        actions={false}
      />
      <section className="sec sec-tight">
        <div className="wrap">
          <ul className="plans">
            {pricing.plans.map((p) => (
              <li key={p.id}>
                <h2>{p.name}</h2>
                {pricing.confirmed && p.monthly !== null ? (
                  <>
                    <p className="price">
                      {money(p.monthly)}
                      <span> / month</span>
                    </p>
                    {p.yearly !== null && <p className="price-note">{money(p.yearly)} billed yearly</p>}
                    <ul>
                      {p.limits.map((l) => (
                        <li key={l}><Check />{l}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="price-pending">Price to be confirmed</p>
                )}
                <Cta href={pricing.confirmed ? getStarted.href : '/contact/'} external={pricing.confirmed && getStarted.external} variant={p.id === 'pro' ? 'primary' : 'secondary'} event="cta_plan">
                  {pricing.confirmed ? getStarted.label : `Ask about ${p.name}`}
                </Cta>
              </li>
            ))}
          </ul>
          {pricing.confirmed && pricing.trial && <p className="demonote">{pricing.trial}</p>}
        </div>
      </section>
      <section className="sec tint">
        <div className="wrap prose-split">
          <div>
            <h2>What the product covers</h2>
            <p className="lead">The core workflows. Ask us which limits and features apply to each plan.</p>
          </div>
          <ul className="ticks ticks-lg">
            {included.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Not sure which plan fits?" body="Tell us how many branches, people and products you have." />
    </>
  );
}
