import { AcrClient } from './acr-client';
import Script from 'next/script';
import analytics from './lib/analytics-config.json';
import './globals.css';
import './v3.css';
import './_refresh/refresh.css';
import type { Metadata } from 'next';
import { site } from './data';
import { JsonLd } from './components';
import { ArticleEnhancer } from './article-enhancer';
import { SkipLink } from './skip-link';

import "./site-chrome-fixes.css";
import "./typography.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Overseas Virtual Assistant | Filipino VA Staffing', template: '%s | Overseas Virtual Assistant' },
  description: 'Plain guides and staffing plans for hiring Filipino virtual assistants based only in the Philippines.',

  icons: { icon: '/logo.svg', shortcut: '/logo.svg', apple: '/logo.svg' },
  manifest: '/manifest.webmanifest',
  openGraph: { title: 'Overseas Virtual Assistant', description: 'Hire Filipino virtual assistants based in the Philippines with a clear role, shift, and review plan.', url: site.url, siteName: 'Overseas Virtual Assistant', type: 'website', images: [{url:'/images/remote-onboarding.jpg',alt:'Remote onboarding planning'}] },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.brand,
    url: site.url,
  };
  const webSite = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.brand,
    url: site.url,
    description: 'Guides and staffing plans for hiring Filipino virtual assistants based in the Philippines.',
    publisher: { '@id': `${site.url}/#organization` },
  };
  return <html lang="en"><head><link rel="preload" href="/refresh/cabinet-grotesk-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/refresh/cabinet-grotesk-700.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body><SkipLink/><JsonLd data={organization}/><JsonLd data={webSite}/>{children}<ArticleEnhancer/><AcrClient/><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG=${JSON.stringify(analytics.acr)};`}</Script><Script src={analytics.acrScript} strategy="afterInteractive"/>
  <Script
    id="databull-analytics"
    src={analytics.databull.script}
    data-website-id={analytics.databull.websiteId}
    data-domain={analytics.databull.domain}
    strategy="afterInteractive"
  /></body></html>;
}
