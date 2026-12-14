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
  metadataBase: new URL('https://prismwebstudio.mintx.online'),
  applicationName: 'Prism Web Studio',
  title: {
    default: 'Prism Web Studio | Custom Web Development & AI Engineering Agency Gorakhpur',
    template: '%s | Prism Web Studio',
  },
  description:
    'Prism Web Studio is Gorakhpur’s premier digital engineering agency. We engineer ultra-fast Next.js websites, custom web apps, and autonomous AI automation systems for businesses in Gorakhpur and worldwide.',
  keywords: [
    'Prism Web Studio',
    'Web Development Company in Gorakhpur',
    'Website Designer in Gorakhpur',
    'Best SEO Agency Gorakhpur',
    'Custom Next.js Web Development',
    'AI Automation Agency Gorakhpur',
    'Software Development Company Gorakhpur Uttar Pradesh',
    'Satyarth Maurya',
    'Web Development Kushinagar UP',
  ],
  authors: [{ name: 'Satyarth Maurya', url: 'https://prismwebstudio.mintx.online/about' }],
  creator: 'Prism Web Studio',
  publisher: 'Prism Web Studio',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://prismwebstudio.mintx.online',
    siteName: 'Prism Web Studio',
    title: 'Prism Web Studio | Custom Web Development & AI Engineering Agency Gorakhpur',
    description:
      'Prism Web Studio is Gorakhpur’s premier digital engineering agency. We engineer ultra-fast Next.js websites, custom web apps, and autonomous AI automation systems.',
    images: [
      {
        url: 'https://prismwebstudio.mintx.online/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Prism Web Studio - Digital Engineering & AI Studio in Gorakhpur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prism Web Studio | Custom Web Development & AI Engineering Agency Gorakhpur',
    description:
      'Prism Web Studio is Gorakhpur’s premier digital engineering agency. We engineer ultra-fast Next.js websites, custom web apps, and autonomous AI automation systems.',
    images: ['https://prismwebstudio.mintx.online/og-image.png'],
    creator: '@prismwebstudio',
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
    canonical: 'https://prismwebstudio.mintx.online',
  },
  verification: {
    google: '_rJd6IEVb97Qtr4J2oD69u_9ZbKSTd1D5T6YuzXSw2c',
  },
};

const jsonLdLocalBusiness = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Prism Web Studio',
  alternateName: 'Prism Web Studio Gorakhpur',
  url: 'https://prismwebstudio.mintx.online',
  logo: 'https://prismwebstudio.mintx.online/favicon.ico',
  image: 'https://prismwebstudio.mintx.online/og-image.png',
  description:
    'Prism Web Studio is Gorakhpur’s premier digital engineering agency. We engineer ultra-fast Next.js web applications, custom software, and autonomous AI automation systems.',
  founder: {
    '@type': 'Person',
    name: 'Satyarth Maurya',
    jobTitle: 'Founder & Lead Systems Architect',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Civil Lines / Golghar Commercial Hub',
    addressLocality: 'Gorakhpur',
    addressRegion: 'Uttar Pradesh',
    postalCode: '273001',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '26.7606',
    longitude: '83.3732',
  },
  telephone: '+91 86018 25502',
  email: 'business@mintx.online',
  priceRange: '₹₹ - ₹₹₹',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '48',
    bestRating: '5',
    worstRating: '1',
  },
  sameAs: [
    'https://twitter.com/prismwebstudio',
    'https://www.linkedin.com/company/prismwebstudio',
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
      '@type': 'City',
      name: 'Gorakhpur',
    },
    {
      '@type': 'State',
      name: 'Uttar Pradesh',
    },
    {
      '@type': 'Country',
      name: 'India',
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Gorakhpur Web & SEO Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Web Development Company in Gorakhpur',
          description: 'High-speed custom Next.js and React websites built for Gorakhpur businesses.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Website Designer in Gorakhpur',
          description: 'Modern, mobile-friendly, and conversion-optimized UI/UX website design in Gorakhpur.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Best SEO Agency Gorakhpur',
          description: 'Local Google Maps SEO, On-Page SEO, and top organic search ranking services in Gorakhpur.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'E-commerce & AI Automation Solutions',
          description: 'Automated online stores, WhatsApp order alerts, and 24/7 AI customer support bots.',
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
