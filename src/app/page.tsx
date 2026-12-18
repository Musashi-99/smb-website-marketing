import Link from 'next/link';
import { Fragment } from 'react';
import { AiTeaser } from '@/components/ai/AiSection';
import { CtaBand, DemoNote, SectionHead } from '@/components/blocks';
import { Cta } from '@/components/Cta';
import { BranchSwitcher, RoleSwitcher, ThreeWayMatch, Workflow } from '@/components/demos';
import { Arrow } from '@/components/icons';
import { Reveal } from '@/components/Reveal';
import { WatchTabs } from '@/components/SimLazy';
import { meta } from '@/components/seo';
import { Shot } from '@/components/Shot';
import { getStarted } from '@/config/cta';
import { site } from '@/config/site';
import { industries } from '@/content/industries';

export const metadata = meta({ title: `${site.name}: ${site.tagline}`, description: site.description, path: '/' });

/** Old single-page-app links looked like /#/pos. Send them to the new page. */
const legacy = `(function(){var h=location.hash;if(h.indexOf('#/')!==0)return;var m={product:'product/',pos:'product/point-of-sale/',catalog:'product/inventory/',inventory:'product/inventory/',purchasing:'product/purchasing/',invoices:'product/purchasing/',customers:'product/loyalty/','online-store':'product/online-selling/',staff:'product/control/',reports:'product/reports-and-accounting/',accounting:'product/reports-and-accounting/',pricing:'pricing/',security:'security/',start:'contact/',industries:'for/retail/'};var p=h.slice(2).split('/');var t=m[p[0]];if(p[0]==='industries'&&p[1])t=/restaurant|cafe/.test(p[1])?'for/food-and-beverage/':/jewel/.test(p[1])?'for/jewellery/':/wholesale/.test(p[1])?'for/wholesale/':'for/retail/';if(t)location.replace(location.pathname+t)})()`;

const people = [
  { who: 'Business owners', line: 'See revenue, cash and losses without asking. Set who can do what.', href: '/product/control/' },
  { who: 'Store and restaurant managers', line: 'Know what is low, raise the order, move stock between branches.', href: '/product/inventory/' },
  { who: 'Inventory managers', line: 'A ledger behind every number, counts, wastage and recipes.', href: '/product/inventory/' },
  { who: 'Purchasing and finance', line: 'Request to payment, with the bill checked against what arrived.', href: '/product/purchasing/' },
  { who: 'Cashiers', line: 'A focused counter: sell, take payment, close the drawer.', href: '/product/point-of-sale/' },
];

const more = [
  { name: 'Online selling', note: 'Needs a developer', line: 'A Storefront API and fulfilment board that sell from the same stock as your counter.', href: '/product/online-selling/' },
  { name: 'Invoice and receipt designs', note: '11 designs', line: 'Layouts by trade, with your logo and colour.', href: '/for/jewellery/' },
  { name: 'Spreadsheet import', note: 'Products and vendors', line: 'Validate rows before anything is saved, then import.', href: '/for/retail/' },
  { name: 'Attendance and task board', note: 'Staff', line: 'Clock in against the register session; track jobs on a kanban board.', href: '/product/control/' },
  { name: 'Expenses and accounting export', note: 'Books', line: 'Log spend, review income and journals, export for your accountant.', href: '/product/reports-and-accounting/' },
  { name: 'Customers and loyalty', note: 'Five tiers', line: 'Profiles, points, coupons and promotions that apply at the till.', href: '/product/loyalty/' },
];

const chain = [
  { name: 'Sales', line: 'A sale lowers stock.' },
  { name: 'Inventory', line: 'Low stock raises an order.' },
  { name: 'Purchasing', line: 'A delivery raises stock.' },
  { name: 'Books', line: 'The checked bill is posted.' },
];

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: legacy }} />

      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <h1 aria-label="Your counter, stockroom and books. Finally in sync.">
              <span aria-hidden="true" className="plain">
                {['Your', 'counter,', 'stockroom', 'and', 'books.'].map((w, i) => (
                  <Fragment key={w}><span className="w"><i style={{ ['--i' as string]: i }}>{w}</i></span>{' '}</Fragment>
                ))}
              </span>
              <span aria-hidden="true" className="sync">
                {['Finally', 'in', 'sync.'].map((w, i) => (
                  <Fragment key={w}><span className="w"><i style={{ ['--i' as string]: i + 5 }}>{w}</i></span>{' '}</Fragment>
                ))}
              </span>
            </h1>
            <p className="lead">
              Run sales, track inventory, manage purchasing and keep every branch connected with one workspace built for growing businesses.
            </p>
            <div className="actions">
              <Cta href={getStarted.href} external={getStarted.external} event="cta_get_started" arrow>{getStarted.label}</Cta>
              <Cta href="/product/" variant="secondary" event="cta_explore">Explore the platform</Cta>
            </div>
          </div>
          <div className="hero-stage" data-live>
            <div className="hero-main">
              <div data-parallax="-26">
                <Shot id="dashboard" priority sizes="(max-width: 1180px) 94vw, 1100px" label="Dashboard" alt="SMB Ops dashboard showing today's revenue, orders, average order value and cash in drawer for the Koramangala branch" />
              </div>
            </div>
            <div className="hero-float">
              <div data-parallax="-60">
                <div className="hf">
                  <Shot id="session" frame="panel" sizes="340px" alt="Cash reconciliation for a closed register session with expected and counted cash matching" />
                </div>
              </div>
            </div>
            <div className="hero-chip hero-chip-a" aria-hidden="true"><span className="hc"><i />Sale · ORD-0008 · $5.70</span></div>
            <div className="hero-chip hero-chip-b" aria-hidden="true"><span className="hc"><i />Stock · Chocolate Cake Slice −1</span></div>
            <div className="hero-chip hero-chip-c" aria-hidden="true"><span className="hc"><i />Low stock · reorder suggested</span></div>
          </div>
          <DemoNote>Actual product screens with sample demonstration data.</DemoNote>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead center title="One business. One connected operational workspace.">
            A sale, a delivery and a supplier bill belong to the same system, so you stop re-entering one into another.
          </SectionHead>
          <Reveal>
            <ol className="chain">
              {chain.map((c, i) => (
                <li key={c.name}>
                  <span className="chain-num">0{i + 1}</span>
                  <strong>{c.name}</strong>
                  <p>{c.line}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="sec sec-tight" aria-labelledby="people">
        <div className="wrap">
          <SectionHead center id="people" title="Built for the people who run the day.">
            Each role gets the part of SMBOps that matters to the job.
          </SectionHead>
          <ul className="people">
            {people.map((p) => (
              <li key={p.who}>
                <Link href={p.href}>
                  <strong>{p.who}</strong>
                  <p>{p.line}</p>
                  <span>Read more <Arrow /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec watch" aria-labelledby="watch">
        <div className="wrap">
          <SectionHead center id="watch" title="Watch it work.">
            Four things your team does every day, replayed with the sample data from the product screens.
          </SectionHead>
          <WatchTabs />
        </div>
      </section>

      <section className="sec pillar pillar-sell" aria-labelledby="sell">
        <div className="wrap">
          <Reveal className="pillar-head">
            <p className="eyebrow"><b>01</b> Sell</p>
            <h2 id="sell">Make every sale count.</h2>
            <p className="lead">A point of sale with register sessions, receipts, customers and loyalty, reading from the same catalog as your shelves.</p>
            <ul className="ticks">
              <li>Open with a float, close against a count</li>
              <li>Record cash, card, UPI or a split</li>
              <li>Attach a customer and award points</li>
            </ul>
            <Cta href="/product/point-of-sale/" variant="link">Explore point of sale</Cta>
          </Reveal>
          <Reveal className="stack">
            <Shot id="pos" label="Point of sale" sizes="(max-width: 1180px) 94vw, 1100px" alt="Point of sale with product cards and a current order ready to charge" />
            <Shot id="payment" frame="panel" className="stack-over" sizes="360px" alt="Payment options for cash, card and UPI with change due" />
          </Reveal>
        </div>
      </section>

      <section className="sec pillar pillar-stock" aria-labelledby="stock">
        <div className="wrap split">
          <Reveal className="pillar-head">
            <p className="eyebrow"><b>02</b> Stock</p>
            <h2 id="stock">Know what you have. Know what you need.</h2>
            <p className="lead">Stock by branch and variant, with every movement on record.</p>
            <dl className="facts">
              <div><dt>Recipes</dt><dd>Selling a recipe item deducts its ingredients.</dd></div>
              <div><dt>Counts and wastage</dt><dd>See what is short, and what losses cost.</dd></div>
              <div><dt>Reorder suggestions</dt><dd>From recent usage and supplier lead time.</dd></div>
            </dl>
            <Cta href="/product/inventory/" variant="link">Explore inventory</Cta>
          </Reveal>
          <Reveal className="stack stack-stock">
            <Shot id="inventory" label="Inventory" alt="Stock levels with value, low stock counts and reorder thresholds" />
            <Shot id="reorder-filters" frame="panel" alt="Reorder suggestion filters for usage window, due items and supplier" />
          </Reveal>
        </div>
      </section>

      <section className="sec pillar pillar-buy" aria-labelledby="buy">
        <div className="wrap">
          <Reveal className="pillar-head pillar-head-wide">
            <p className="eyebrow"><b>03</b> Buy &amp; pay</p>
            <h2 id="buy">Control purchasing from request to payment.</h2>
            <p className="lead">Requisitions, quotes, purchase orders, goods receipts and supplier invoices stay linked. Pay for what arrived.</p>
          </Reveal>
          <div className="buy-grid">
            <Reveal>
              <ThreeWayMatch />
            </Reveal>
            <Reveal className="buy-shots">
              <Shot id="invoice" label="Vendor invoice" alt="Disputed vendor invoice held for review because tax does not match" />
              <Shot id="po" label="Purchase order" alt="Received purchase order with amount due and a prompt to capture the bill" />
            </Reveal>
          </div>
          <Cta href="/product/purchasing/" variant="link">Explore purchasing and payables</Cta>
        </div>
      </section>

      <section className="sec pillar pillar-control" aria-labelledby="control">
        <div className="wrap">
          <Reveal className="pillar-head pillar-head-wide">
            <p className="eyebrow"><b>04</b> Control</p>
            <h2 id="control">Stay in control as your business grows.</h2>
            <p className="lead">Roles, approval limits and an audit log across every branch, with reports and accounting views built from the same records.</p>
          </Reveal>
          <Reveal>
            <RoleSwitcher
              owner={<Shot id="roles" label="Roles" alt="All roles, with the owner holding 202 of 202 permissions" />}
              cashier={<Shot id="role-cashier" label="Cashier role" alt="Cashier permissions with order creation on and void and refund off" />}
            />
          </Reveal>
          <div className="duo">
            <Reveal>
              <Shot id="performance" frame="panel" alt="Product performance summary with revenue, top seller and estimated margin" />
              <p><strong>Reports that answer the daily questions.</strong> A dashboard and 22 reports, plus accounting views and export.</p>
            </Reveal>
            <Reveal>
              <Shot id="audit" frame="panel" alt="Audit log of actions with date and user" />
              <p><strong>A record of who did what.</strong> Filter the audit log and export it as CSV.</p>
            </Reveal>
          </div>
          <div className="linkrow">
            <Cta href="/product/control/" variant="link">Roles and control</Cta>
            <Cta href="/product/reports-and-accounting/" variant="link">Reports and accounting</Cta>
          </div>
        </div>
      </section>

      <section className="sec dark" aria-labelledby="flow">
        <div className="wrap">
          <header className="head">
            <p className="eyebrow">The connected workflow</p>
            <h2 id="flow">From one sale to a settled bill.</h2>
            <p className="lead">Each step leaves a record that the next one uses.</p>
          </header>
          <Workflow
            screens={[
              <Shot key="1" id="pos" alt="Point of sale order" />,
              <Shot key="2" id="stock-moves" alt="Stock transactions of type sale" />,
              <Shot key="3" id="requisition" alt="Requisition for tea running low, converted to a purchase order" />,
              <Shot key="4" id="po" alt="Purchase order sent to a supplier" />,
              <Shot key="5" id="receipt" alt="Order line with ordered, received and rejected quantities" />,
              <Shot key="6" id="invoice" alt="Supplier invoice checked and held for a tax mismatch" />,
            ]}
          />
          <DemoNote>Sample screens from demonstration data. They show each step, not one continuous transaction.</DemoNote>
        </div>
      </section>

      <AiTeaser />

      <section className="sec" aria-labelledby="who">
        <div className="wrap">
          <header className="head">
            <p className="eyebrow">Solutions</p>
            <h2 id="who">Built for real business operations.</h2>
          </header>
          <ul className="trades">
            {industries.map((i) => (
              <li key={i.slug}>
                <Link href={`/for/${i.slug}/`}>
                  <strong>{i.name}</strong>
                  <p>{i.summary}</p>
                  <span>
                    See how <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec tint" aria-labelledby="branches">
        <div className="wrap split">
          <Reveal className="pillar-head">
            <p className="eyebrow">Multi-branch</p>
            <h2 id="branches">Every branch, one account.</h2>
            <p className="lead">Keep stock and settings per location, move goods with tracked transfers, and give staff access only to the branches they work in.</p>
            <BranchSwitcher />
            <Cta href="/product/multi-branch/" variant="link">Explore multi-branch</Cta>
          </Reveal>
          <Reveal className="stack">
            <Shot id="branches" label="Branches" alt="Branches page with two active locations" />
            <Shot id="transfer" label="Stock transfer" alt="Dispatched stock transfer from MG Road to Vaishali Nagar" />
          </Reveal>
        </div>
      </section>

      <section className="sec" aria-labelledby="more">
        <div className="wrap">
          <SectionHead center id="more" title="And the details that make it usable.">
            Smaller capabilities that save real time. The FAQ lists what SMBOps does not do.
          </SectionHead>
          <ul className="more">
            {more.map((m) => (
              <li key={m.name}>
                <Link href={m.href}>
                  <em>{m.note}</em>
                  <strong>{m.name}</strong>
                  <p>{m.line}</p>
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
