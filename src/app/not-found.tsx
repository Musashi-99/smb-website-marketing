import type { Metadata } from 'next';
import { Cta } from '@/components/Cta';

export const metadata: Metadata = {
  title: { absolute: 'Page not found · SMBOps' },
  description: 'This address does not exist on the SMBOps website.',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="lost">
      <div className="wrap">
        <p className="code">404</p>
        <h1>This page is not on the shelf.</h1>
        <p className="lead">The address may have changed. Start again from the home page or the product overview.</p>
        <div className="actions">
          <Cta href="/">Go to home</Cta>
          <Cta href="/product/" variant="secondary">Explore the platform</Cta>
        </div>
      </div>
    </section>
  );
}
