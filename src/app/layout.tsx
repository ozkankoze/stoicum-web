import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { RevealScript } from '@/components/Reveal';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { SITE } from '@/lib/site';
import './globals.css';

const cormorant = localFont({
  variable: '--font-cormorant',
  display: 'swap',
  src: [
    { path: '../fonts/CormorantGaramond_400Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/CormorantGaramond_400Regular_Italic.woff2', weight: '400', style: 'italic' },
    { path: '../fonts/CormorantGaramond_500Medium.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/CormorantGaramond_500Medium_Italic.woff2', weight: '500', style: 'italic' },
    { path: '../fonts/CormorantGaramond_600SemiBold.woff2', weight: '600', style: 'normal' },
  ],
});

const inter = localFont({
  variable: '--font-inter',
  display: 'swap',
  src: [
    { path: '../fonts/Inter_400Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/Inter_500Medium.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/Inter_600SemiBold.woff2', weight: '600', style: 'normal' },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: '%s · STOICUM' },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'STOICUM — Master Yourself' }],
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: SITE.title, description: SITE.description, images: ['/og.jpg'] },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#0b0c0a', colorScheme: 'dark' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/icon-512.png`,
      email: SITE.emails.support,
      sameAs: [SITE.social.instagram, SITE.social.tiktok],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: 'en',
      publisher: { '@id': `${SITE.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <RevealScript />
      </head>
      <body className="min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-gold">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
