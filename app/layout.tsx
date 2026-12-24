import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Manrope } from 'next/font/google';
import { type ReactNode, ViewTransition } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Footer } from '@/components/site/footer';
import { Header } from '@/components/site/header';
import { page, site } from '@/lib/seo';
import './globals.css';
import './hemansai.css';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', preload: false });

export const metadata: Metadata = {
  ...page('/', 'HemansAI, AI product studio', 'HemansAI builds AI products, uses them and teaches what it learns.'),
  metadataBase: new URL(site),
};

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'HemansAI',
  url: site,
  logo: `${site}/brand/mark.svg`,
  description: 'AI product studio',
  founder: { '@type': 'Person', name: 'Himanshu Ramchandani' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <noscript>
          {/* Without JavaScript the answers stay open and the menu is the footer. */}
          <style>{'[data-slot="focus-accordion"] section{height:auto!important}'}</style>
        </noscript>
        <Header />
        <ViewTransition default="hai-page"><main id="main">{children}</main></ViewTransition>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <Analytics />
      </body>
    </html>
  );
}
