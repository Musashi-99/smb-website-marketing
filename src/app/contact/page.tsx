import { PageHero } from '@/components/blocks';
import { ContactForm } from '@/components/ContactForm';
import { Cta } from '@/components/Cta';
import { meta } from '@/components/seo';
import { site } from '@/config/site';

export const metadata = meta({
  title: 'Contact',
  description: 'Talk to us about running your counter, stockroom and books in SMBOps.',
  path: '/contact/',
});

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact and demo" title="Tell us how your business runs." summary="Branches, products, suppliers and the part of the day that costs you the most time." actions={false} />
      <section className="sec sec-tight">
        <div className="wrap contact">
          <aside>
            {!site.signupUrl && (
              <div>
                <h2 className="h4">Getting started</h2>
                <p>Online sign-up is not open from this website yet.</p>
              </div>
            )}
            {site.demoUrl && (
              <div>
                <h2 className="h4">Book a demo</h2>
                <Cta href={site.demoUrl} external event="cta_demo">Choose a time</Cta>
              </div>
            )}
            {site.contactEmail && (
              <div>
                <h2 className="h4">Email</h2>
                <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
              </div>
            )}
            <div>
              <h2 className="h4">Useful to include</h2>
              <ul>
                <li>Number of branches and staff</li>
                <li>Roughly how many products you stock</li>
                <li>What you use today</li>
              </ul>
            </div>
          </aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
