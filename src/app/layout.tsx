import type { Metadata } from 'next';
import { Suspense } from 'react';
import Script from 'next/script';
import './globals.css';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomCtaBar from '@/components/layout/MobileBottomCtaBar';
import { Toaster } from '@/components/ui/toaster';
import { AnalyticsTracker } from '@/components/analytics/AnalyticsTracker';
import { Analytics } from '@vercel/analytics/next';
import { siteConfig } from '@/lib/site-config';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  adjustFontFallback: true,
  preload: true,
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  adjustFontFallback: true,
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    'Prism Web Studio engineers ultra-fast Next.js websites, multi-tenant SaaS platforms, and autonomous AI automation systems for ambitious businesses across India, UAE, the United States, and the United Kingdom — headquartered in India.',
  keywords: [
    'Prism Web Studio',
    'Next.js Development Agency',
    'Custom Next.js Web Development',
    'SaaS Engineering Agency India',
    'AI Automation Agency',
    'WhatsApp AI Automation Systems',
    'Web Development Company Dubai UAE',
    'Technical SEO and GEO Agency',
    'Full-Stack React TypeScript Agency',
    'Prince Yadav',
  ],
  authors: [{ name: siteConfig.founder.name, url: siteConfig.founder.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      'Prism Web Studio engineers ultra-fast Next.js websites, multi-tenant SaaS platforms, and autonomous AI automation systems for businesses across India, UAE, US & UK.',
    images: [
      {
        url: `${siteConfig.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      'Prism Web Studio engineers ultra-fast Next.js websites, multi-tenant SaaS platforms, and autonomous AI automation systems for businesses across India, UAE, US & UK.',
    images: [`${siteConfig.url}/og-image.png`],
    creator: siteConfig.social.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
  verification: {
    google: siteConfig.googleVerification,
  },
};

const jsonLdLocalBusiness = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  name: siteConfig.name,
  alternateName: 'Prism Web Studio',
  url: siteConfig.url,
  logo: `${siteConfig.url}/favicon.ico`,
  image: `${siteConfig.url}/og-image.png`,
  description:
    'Prism Web Studio is a custom Next.js, multi-tenant SaaS, and AI automation agency headquartered in India, serving ambitious businesses across India, UAE, the United States, and the United Kingdom.',
  founder: {
    '@type': 'Person',
    name: siteConfig.founder.name,
    jobTitle: siteConfig.founder.jobTitle,
    url: siteConfig.founder.url,
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.hq.streetAddress,
    addressLocality: siteConfig.hq.addressLocality,
    addressRegion: siteConfig.hq.addressRegion,
    postalCode: siteConfig.hq.postalCode,
    addressCountry: siteConfig.hq.addressCountry,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: siteConfig.hq.latitude,
    longitude: siteConfig.hq.longitude,
  },
  telephone: siteConfig.phone.display,
  email: siteConfig.emails.business,
  priceRange: '₹25,000 - ₹5,00,000+ | $1,500 - $25,000+',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '48',
    bestRating: '5',
    worstRating: '1',
  },
  sameAs: [
    siteConfig.social.twitter,
    siteConfig.social.linkedin,
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '20:00',
    },
  ],
  areaServed: [
    {
      '@type': 'Country',
      name: 'India',
    },
    {
      '@type': 'Country',
      name: 'United Arab Emirates',
    },
    {
      '@type': 'Country',
      name: 'United States',
    },
    {
      '@type': 'Country',
      name: 'United Kingdom',
    },
    {
      '@type': 'City',
      name: 'Gorakhpur',
    },
    {
      '@type': 'State',
      name: 'Uttar Pradesh',
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Global Web, SaaS & AI Engineering Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Next.js Web Development',
          description: 'Sub-second Next.js and React web applications engineered for conversion, Core Web Vitals, and global scale.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Automation & WhatsApp Systems',
          description: 'Autonomous AI agents, bilingual WhatsApp Business Cloud API workflows, and CRM lead automation systems.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Multi-Tenant SaaS Engineering',
          description: 'Production-grade SaaS platforms, admin dashboards, billing integrations, and PostgreSQL cloud architectures.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Technical SEO & GEO',
          description: 'Schema architecture, Core Web Vitals engineering, organic growth systems, and AI search engine optimization.',
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLocalBusiness) }}
        />
      </head>
      <body className="min-h-screen bg-white text-neutral-900 font-sans antialiased flex flex-col justify-between selection:bg-neutral-900 selection:text-white">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P8VSMTB2"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
          `}
        </Script>
        <Script
          id="gtm-loader"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-P8VSMTB2"
          strategy="afterInteractive"
        />
        <Navbar />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        <MobileBottomCtaBar />
        <Toaster />
        <Suspense fallback={null}>
          <AnalyticsTracker />
        </Suspense>
        <Analytics />
        <Script
          id="google-ads-gtag-loader"
          src="https://www.googletagmanager.com/gtag/js?id=AW-18631070785"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'AW-18631070785');
          `}
        </Script>
      </body>
    </html>
  );
}
