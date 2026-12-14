import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { JsonLd } from '@/components/blocks';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Motion } from '@/components/Motion';
import { MotionProvider } from '@/components/MotionProvider';
import { site } from '@/config/site';

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: `${site.name}: ${site.tagline}`,
  description: site.description,
};

export const viewport: Viewport = { themeColor: '#0E0E10' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>
          <a href="#main" className="skip">Skip to content</a>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <Motion />
        </MotionProvider>
        {site.url && (
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: site.name,
              description: site.description,
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web browser',
              url: site.url,
            }}
          />
        )}
        {site.plausibleDomain && <Script src="https://plausible.io/js/script.js" data-domain={site.plausibleDomain} strategy="afterInteractive" />}
      </body>
    </html>
  );
}
