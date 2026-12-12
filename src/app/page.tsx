import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowRight, 
  CheckCircle2, 
  Code2, 
  Cpu, 
  Zap, 
  ShieldCheck, 
  Sparkles, 
  Server, 
  Layers, 
  Search, 
  Phone, 
  ExternalLink,
  MapPin,
  Rocket
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import dynamic from 'next/dynamic';
import HeroBentoShowcase from '@/components/home/HeroBentoShowcase';
import HeroQuickQuote from '@/components/home/HeroQuickQuote';
import { getProjects } from '@/features/content/actions/content';

const TestimonialsSlider = dynamic(
  () => import('@/components/home/TestimonialsSlider'),
  {
    loading: () => (
      <div className="w-full min-h-[440px] animate-pulse bg-neutral-100/70 rounded-lg border border-neutral-200" />
    ),
  }
);

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How long does a website development project take with Prism Web Studio?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard business showcase websites and landing pages are delivered in 5 to 7 working days. Custom e-commerce portals with PhonePe/GPay UPI integration require 10 to 14 days, while complex custom web applications take 2 to 4 weeks with full quality assurance.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why should businesses choose custom Next.js development over WordPress or Shopify?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Custom Next.js applications eliminate bloated third-party plugins, security vulnerabilities, and sluggish database queries common in traditional CMS platforms. Next.js delivers sub-500ms load speeds, perfect 99+ Core Web Vitals, complete code ownership, and 3x higher conversion rates without monthly plugin licensing fees.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Prism Web Studio offer WhatsApp alerts and AI automation for businesses?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! We integrate automated WhatsApp lead notifications, 24/7 AI customer inquiry bots, automated CRM customer follow-ups, and instant quotation calculators that save hours of manual operational time.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who owns the intellectual property and source code of the project?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You own 100% of the customized frontend source code, visual designs, database schemas, and creative assets upon full milestone payment. We provide complete GitHub repository transfer with zero vendor lock-in.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is Prism Web Studio located and which regions do you serve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Prism Web Studio is headquartered in Civil Lines / Golghar Commercial Hub, Gorakhpur, Uttar Pradesh (UP 273001), with our regional engineering lab in Kushinagar. We actively serve businesses across Gorakhpur, Deoria, Basti, Maharajganj, Lucknow, as well as pan-India and international clients.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide post-launch maintenance and technical support?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every project includes an initial 30-day comprehensive bug-fix warranty. Additionally, we provide ongoing retainer packages covering 24/7 uptime monitoring, security patches, edge cache optimization, and continuous feature expansion.',
      },
    },
  ],
};

export default async function HomePage() {
  const projects = await getProjects();
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="space-y-0 bg-white text-neutral-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      
      {/* ==================== 1. HERO SECTION WITH MONOCHROME DOT-MATRIX & BENTO SHOWCASE ==================== */}
      <section className="relative pt-16 pb-20 md:pb-24 border-b border-neutral-200/80 bg-gradient-to-b from-neutral-50/80 via-white to-white overflow-hidden">
        {/* Subtle Engineering Dot-Matrix Pattern */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `radial-gradient(#18181b 1.2px, transparent 1.2px), radial-gradient(#71717a 1px, transparent 1px)`,
            backgroundSize: '36px 36px',
            backgroundPosition: '0 0, 18px 18px'
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-800 text-xs font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-neutral-900 animate-pulse"></span>
                <span>Custom Next.js Websites • WhatsApp Lead Systems • Delivered in 5–7 Days</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.12]">
                High-Converting Websites &amp; <br/>
                <span className="text-neutral-950 underline decoration-neutral-300 decoration-2 underline-offset-8">WhatsApp Lead Systems</span>
              </h1>
              
              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-2xl font-normal">
                Built to rank on Google and turn visitors into WhatsApp inquiries and phone calls — delivered in 5–7 days. Powered by fast Next.js technology, 99+ Core Web Vitals, and 100% code ownership with zero bloated templates.
              </p>

              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-neutral-600 pt-1">
                <span className="text-neutral-600">Serving Purvanchal &amp; Pan-India:</span>
                <Link href="/web-development-company-in-gorakhpur" className="text-neutral-900 hover:underline">Web Development Gorakhpur</Link>
                <span>•</span>
                <Link href="/website-designer-in-gorakhpur" className="text-neutral-900 hover:underline">Website Designer</Link>
                <span>•</span>
                <Link href="/seo-services-in-gorakhpur" className="text-neutral-900 hover:underline">Google Maps SEO</Link>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact?type=project"
                  className="relative inline-flex items-center gap-2 px-7 py-4 text-sm font-bold text-white bg-neutral-950 hover:bg-neutral-800 active:scale-95 rounded-lg shadow-sm transition-all duration-200 overflow-hidden group min-h-[48px]"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span>Start Your Project</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>

                <a
                  href="tel:+918601825502"
                  className="inline-flex items-center gap-2 px-6 py-4 text-sm font-bold text-neutral-900 bg-white hover:bg-neutral-50 border border-neutral-300 rounded-lg shadow-sm transition active:scale-95 min-h-[48px]"
                >
                  <Phone className="w-4 h-4 text-neutral-950" />
                  <span>Call: +91 86018 25502</span>
                </a>
              </div>

              {/* Instant Quotation & Lead Form */}
              <HeroQuickQuote />

              {/* Verified Performance Metrics */}
              <div className="pt-6 border-t border-neutral-200 grid grid-cols-3 gap-6">
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-neutral-950">99+</p>
                  <p className="text-xs text-neutral-600 font-semibold mt-0.5">Core Web Vitals Score</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-neutral-950">0.4s</p>
                  <p className="text-xs text-neutral-600 font-semibold mt-0.5">Mobile Load Speed</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-neutral-950">100%</p>
                  <p className="text-xs text-neutral-600 font-semibold mt-0.5">Full Code Ownership</p>
                </div>
              </div>
            </div>

            {/* Right Visual Bento Showcase */}
            <div className="lg:col-span-5">
              <HeroBentoShowcase />
            </div>

          </div>
        </div>
      </section>

      {/* ==================== 2. CORE CAPABILITIES (BESPOKE ENGINEERING BENTO) ==================== */}
      <section className="py-16 md:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 bg-neutral-100 px-3.5 py-1 rounded-full border border-neutral-200">
              High-Converting Solutions
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
              Modern Web Systems &amp; Revenue Engines
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed font-normal">
              We replace bloated WordPress plugins and sluggish CMS templates with clean, modular Next.js architecture built to scale your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Service 1: Next.js Engineering */}
            <Link 
              href="/web-development-company-in-gorakhpur"
              className="p-6 sm:p-7 rounded-lg border border-neutral-200/90 bg-white shadow-sm hover:shadow-xl hover:border-neutral-950 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-lg bg-neutral-100 text-neutral-950 border border-neutral-200 flex items-center justify-center group-hover:bg-neutral-950 group-hover:text-white transition duration-200">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-neutral-800 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded-full">
                    0.4s Page Load
                  </span>
                </div>
                <h3 className="text-xl font-bold text-neutral-950 mb-2 group-hover:text-neutral-700 transition">
                  Full-Stack Next.js 15 &amp; Web Apps
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-5">
                  Bespoke web applications engineered with Next.js 15, React 19 &amp; TypeScript. Sub-500ms edge rendering, zero database latency, and flawless 100/100 Core Web Vitals.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['Next.js 15', 'React 19', 'TypeScript', 'Tailwind'].map((tag) => (
                    <span key={tag} className="text-[10px] font-bold bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:underline underline-offset-4 min-h-[44px]">
                <span>Explore Web Architecture</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Service 2: AI & WhatsApp Automations */}
            <Link 
              href="/services"
              className="p-6 sm:p-7 rounded-lg border border-neutral-200/90 bg-white shadow-sm hover:shadow-xl hover:border-neutral-950 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-lg bg-neutral-100 text-neutral-950 border border-neutral-200 flex items-center justify-center group-hover:bg-neutral-950 group-hover:text-white transition duration-200">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-neutral-800 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded-full">
                    24/7 Automated
                  </span>
                </div>
                <h3 className="text-xl font-bold text-neutral-950 mb-2 group-hover:text-neutral-700 transition">
                  Autonomous AI Agents &amp; WhatsApp CRM
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-5">
                  Direct WhatsApp Cloud API integrations, automated customer lead capture, instant quote calculators, and autonomous support workflows that convert visitors around the clock.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['WhatsApp API', 'Claude / GPT-4o', 'Lead Webhooks', 'Instant Quotes'].map((tag) => (
                    <span key={tag} className="text-[10px] font-bold bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:underline underline-offset-4 min-h-[44px]">
                <span>Explore AI Systems</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Service 3: High-Scale E-Commerce */}
            <Link 
              href="/services"
              className="p-6 sm:p-7 rounded-lg border border-neutral-200/90 bg-white shadow-sm hover:shadow-xl hover:border-neutral-950 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-lg bg-neutral-100 text-neutral-950 border border-neutral-200 flex items-center justify-center group-hover:bg-neutral-950 group-hover:text-white transition duration-200">
                    <Server className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-neutral-800 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded-full">
                    0% Platform Fee
                  </span>
                </div>
                <h3 className="text-xl font-bold text-neutral-950 mb-2 group-hover:text-neutral-700 transition">
                  High-Scale E-Commerce &amp; UPI Checkouts
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-5">
                  Direct-to-consumer digital storefronts with seamless PhonePe, Google Pay, and UPI payments. Automated WhatsApp order updates, real-time inventory, and 100% code ownership.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['PhonePe / GPay', 'PostgreSQL', '0% Commission', 'Order Tracking'].map((tag) => (
                    <span key={tag} className="text-[10px] font-bold bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:underline underline-offset-4 min-h-[44px]">
                <span>Explore Online Stores</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Service 4: Technical SEO & Authority */}
            <Link 
              href="/seo-services-in-gorakhpur"
              className="p-6 sm:p-7 rounded-lg border border-neutral-200/90 bg-white shadow-sm hover:shadow-xl hover:border-neutral-950 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-lg bg-neutral-100 text-neutral-950 border border-neutral-200 flex items-center justify-center group-hover:bg-neutral-950 group-hover:text-white transition duration-200">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-neutral-800 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded-full">
                    Rank #1 Google
                  </span>
                </div>
                <h3 className="text-xl font-bold text-neutral-950 mb-2 group-hover:text-neutral-700 transition">
                  Programmatic Technical SEO &amp; Google 3-Pack
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-5">
                  Google Maps 3-Pack domination, rich JSON-LD semantic schemas, high-intent buyer keyword strategy, and technical audits engineered to capture inbound commercial calls.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['Google 3-Pack', 'JSON-LD Schema', 'Lighthouse 100', 'Local Citations'].map((tag) => (
                    <span key={tag} className="text-[10px] font-bold bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:underline underline-offset-4 min-h-[44px]">
                <span>Check SEO Strategy</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== 3. ARCHITECTURAL COMPARISON (WHY NEXT.JS BEATS CMS) ==================== */}
      <section className="cv-auto py-16 md:py-24 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 bg-neutral-200/80 px-3.5 py-1 rounded-full border border-neutral-300">
              Technical Comparison
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
              Why High-Growth Brands Choose Prism Over Traditional CMS
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-normal">
              Modern search engines and high-intent clients demand sub-second speed, zero security exposure, and flawless Core Web Vitals. Here is how our custom Next.js stack compares to standard WordPress and generic page builders.
            </p>
          </div>

          {/* Desktop Table View (Hidden on mobile) */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-neutral-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-100 text-xs font-bold uppercase tracking-wider text-neutral-700">
                  <th className="py-5 px-6">Benchmark Parameter</th>
                  <th className="py-5 px-6 text-neutral-950 bg-neutral-200/50 font-black">Prism Custom Architecture (Next.js)</th>
                  <th className="py-5 px-6 text-neutral-600">WordPress / Generic Builders</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-sm text-neutral-700">
                <tr>
                  <td className="py-4 px-6 font-bold text-neutral-950">Average Page Load Speed</td>
                  <td className="py-4 px-6 font-bold text-neutral-950 bg-neutral-50/70">
                    <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span>0.3s - 0.7s (Instant Edge Render)</span>
                  </td>
                  <td className="py-4 px-6 text-neutral-500 font-medium">2.8s - 6.5s (Heavy Database Queries)</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-neutral-950">Google Core Web Vitals Score</td>
                  <td className="py-4 px-6 font-bold text-neutral-950 bg-neutral-50/70">
                    <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span>98 - 100/100 (Passes All Audits)</span>
                  </td>
                  <td className="py-4 px-6 text-neutral-500 font-medium">35 - 65/100 (Fails LCP &amp; CLS)</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-neutral-950">Security &amp; Vulnerability Exposure</td>
                  <td className="py-4 px-6 font-bold text-neutral-950 bg-neutral-50/70">
                    <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span>Bank-Grade (Static Edge, Zero SQL Risk)</span>
                  </td>
                  <td className="py-4 px-6 text-neutral-500 font-medium">High Risk (Vulnerable Plugins &amp; Exploits)</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-neutral-950">Conversion Rate Benchmark</td>
                  <td className="py-4 px-6 font-bold text-neutral-950 bg-neutral-50/70">
                    <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span>3.8% - 6.2% Average Conversion</span>
                  </td>
                  <td className="py-4 px-6 text-neutral-500 font-medium">1.1% - 1.8% Standard Industry Average</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-neutral-950">Code &amp; Intellectual Property Ownership</td>
                  <td className="py-4 px-6 font-bold text-neutral-950 bg-neutral-50/70">
                    <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span>100% Client Owned (Zero License Fees)</span>
                  </td>
                  <td className="py-4 px-6 text-neutral-500 font-medium">Platform Lock-In &amp; Mandatory Monthly Add-ons</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-neutral-950">Mobile Fluidity &amp; User Experience</td>
                  <td className="py-4 px-6 font-bold text-neutral-950 bg-neutral-50/70">
                    <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span>App-Like Navigation &amp; Instant Caching</span>
                  </td>
                  <td className="py-4 px-6 text-neutral-500 font-medium">Sluggish Screen Refreshes &amp; Layout Shifts</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Responsive Card Comparison Format */}
          <div className="md:hidden space-y-4">
            {/* Card 1: Page Speed */}
            <div className="bg-white rounded-lg border border-neutral-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                <span className="font-extrabold text-sm text-neutral-950">Average Page Load Speed</span>
                <Zap className="w-4 h-4 text-neutral-950" />
              </div>
              <div className="space-y-2">
                <div className="p-3 bg-neutral-100 border border-neutral-200 rounded-lg space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-neutral-950 uppercase tracking-wide">Prism Next.js</span>
                    <span className="text-[11px] font-black text-neutral-950 bg-white px-2 py-0.5 rounded border border-neutral-300">0.3s - 0.7s</span>
                  </div>
                  <p className="text-xs text-neutral-700 font-medium pt-1">Instant Edge Render with zero latency</p>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-neutral-600 uppercase tracking-wide">WordPress / Builders</span>
                    <span className="text-[11px] font-bold text-neutral-600 bg-white px-2 py-0.5 rounded border border-neutral-200">2.8s - 6.5s</span>
                  </div>
                  <p className="text-xs text-neutral-500 font-normal pt-1">Heavy database queries and bloated PHP</p>
                </div>
              </div>
            </div>

            {/* Card 2: Core Web Vitals */}
            <div className="bg-white rounded-lg border border-neutral-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                <span className="font-extrabold text-sm text-neutral-950">Google Core Web Vitals</span>
                <Sparkles className="w-4 h-4 text-neutral-950" />
              </div>
              <div className="space-y-2">
                <div className="p-3 bg-neutral-100 border border-neutral-200 rounded-lg space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-neutral-950 uppercase tracking-wide">Prism Next.js</span>
                    <span className="text-[11px] font-black text-neutral-950 bg-white px-2 py-0.5 rounded border border-neutral-300">98 - 100 / 100</span>
                  </div>
                  <p className="text-xs text-neutral-700 font-medium pt-1">Passes all Google audits with perfect signals</p>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-neutral-600 uppercase tracking-wide">WordPress / Builders</span>
                    <span className="text-[11px] font-bold text-neutral-600 bg-white px-2 py-0.5 rounded border border-neutral-200">35 - 65 / 100</span>
                  </div>
                  <p className="text-xs text-neutral-500 font-normal pt-1">Fails LCP &amp; CLS layout shifts on mobile</p>
                </div>
              </div>
            </div>

            {/* Card 3: Security */}
            <div className="bg-white rounded-lg border border-neutral-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                <span className="font-extrabold text-sm text-neutral-950">Security &amp; Vulnerability</span>
                <ShieldCheck className="w-4 h-4 text-neutral-950" />
              </div>
              <div className="space-y-2">
                <div className="p-3 bg-neutral-100 border border-neutral-200 rounded-lg space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-neutral-950 uppercase tracking-wide">Prism Next.js</span>
                    <span className="text-[11px] font-black text-neutral-950 bg-white px-2 py-0.5 rounded border border-neutral-300">Bank-Grade</span>
                  </div>
                  <p className="text-xs text-neutral-700 font-medium pt-1">Static Edge serverless, zero SQL injection risk</p>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-neutral-600 uppercase tracking-wide">WordPress / Builders</span>
                    <span className="text-[11px] font-bold text-neutral-600 bg-white px-2 py-0.5 rounded border border-neutral-200">High Risk</span>
                  </div>
                  <p className="text-xs text-neutral-500 font-normal pt-1">Vulnerable plugins and frequent database exploits</p>
                </div>
              </div>
            </div>

            {/* Card 4: Conversion Rate */}
            <div className="bg-white rounded-lg border border-neutral-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                <span className="font-extrabold text-sm text-neutral-950">Conversion Rate Benchmark</span>
                <CheckCircle2 className="w-4 h-4 text-neutral-950" />
              </div>
              <div className="space-y-2">
                <div className="p-3 bg-neutral-100 border border-neutral-200 rounded-lg space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-neutral-950 uppercase tracking-wide">Prism Next.js</span>
                    <span className="text-[11px] font-black text-neutral-950 bg-white px-2 py-0.5 rounded border border-neutral-300">3.8% - 6.2%</span>
                  </div>
                  <p className="text-xs text-neutral-700 font-medium pt-1">3x higher conversion from sub-second speed</p>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-neutral-600 uppercase tracking-wide">WordPress / Builders</span>
                    <span className="text-[11px] font-bold text-neutral-600 bg-white px-2 py-0.5 rounded border border-neutral-200">1.1% - 1.8%</span>
                  </div>
                  <p className="text-xs text-neutral-500 font-normal pt-1">Standard sluggish conversion rates</p>
                </div>
              </div>
            </div>

            {/* Card 5: IP Ownership */}
            <div className="bg-white rounded-lg border border-neutral-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                <span className="font-extrabold text-sm text-neutral-950">Code &amp; IP Ownership</span>
                <Layers className="w-4 h-4 text-neutral-950" />
              </div>
              <div className="space-y-2">
                <div className="p-3 bg-neutral-100 border border-neutral-200 rounded-lg space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-neutral-950 uppercase tracking-wide">Prism Next.js</span>
                    <span className="text-[11px] font-black text-neutral-950 bg-white px-2 py-0.5 rounded border border-neutral-300">100% Owned</span>
                  </div>
                  <p className="text-xs text-neutral-700 font-medium pt-1">Zero vendor lock-in, full GitHub transfer</p>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-neutral-600 uppercase tracking-wide">WordPress / Builders</span>
                    <span className="text-[11px] font-bold text-neutral-600 bg-white px-2 py-0.5 rounded border border-neutral-200">Locked-in</span>
                  </div>
                  <p className="text-xs text-neutral-500 font-normal pt-1">Monthly plugin licenses and platform dependency</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. GEOGRAPHIC AUTHORITY (INDIA & GLOBAL) ==================== */}
      <section className="cv-auto py-16 md:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
                Enterprise Standards with Direct Engineering Accountability
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed font-normal">
                Prism Web Studio delivers top-tier software engineering for national and international clients, powered by our physical presence in Uttar Pradesh (Gorakhpur Commercial HQ &amp; Kushinagar Engineering Lab). Whether scaling a D2C brand or launching an enterprise SaaS portal, you work directly with senior systems architects.
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                By combining modern engineering standards with local market understanding, our clients receive top 1% website quality at unbeatable return on investment.
              </p>
              <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold text-neutral-800">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-neutral-100 border border-neutral-200">
                  <MapPin className="w-3.5 h-3.5 text-neutral-950 shrink-0" />
                  <span>Gorakhpur HQ (Civil Lines / Golghar)</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-neutral-100 border border-neutral-200">
                  <Cpu className="w-3.5 h-3.5 text-neutral-950 shrink-0" />
                  <span>Purvanchal Lab (Kushinagar)</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-neutral-100 border border-neutral-200">
                  <Rocket className="w-3.5 h-3.5 text-neutral-950 shrink-0" />
                  <span>Serving Purvanchal &amp; Pan-India</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="p-6 rounded-lg border border-neutral-200 bg-neutral-50/70 space-y-2">
                <p className="text-3xl sm:text-4xl font-black text-neutral-950">30+</p>
                <h3 className="text-sm font-bold text-neutral-950">Custom Systems Deployed</h3>
                <p className="text-xs text-neutral-600">From high-conversion business sites to mission-critical SaaS tools.</p>
              </div>
              <div className="p-6 rounded-lg border border-neutral-200 bg-neutral-50/70 space-y-2">
                <p className="text-3xl sm:text-4xl font-black text-neutral-950">99.9%</p>
                <h3 className="text-sm font-bold text-neutral-950">Guaranteed System Uptime</h3>
                <p className="text-xs text-neutral-600">Multi-region cloud failovers and automated data redundancy.</p>
              </div>
              <div className="p-6 rounded-lg border border-neutral-200 bg-neutral-50/70 space-y-2">
                <p className="text-3xl sm:text-4xl font-black text-neutral-950">&lt;24h</p>
                <h3 className="text-sm font-bold text-neutral-950">Support Response SLA</h3>
                <p className="text-xs text-neutral-600">Direct senior engineer communication with zero ticket bureaucracy.</p>
              </div>
              <div className="p-6 rounded-lg border border-neutral-200 bg-neutral-50/70 space-y-2">
                <p className="text-3xl sm:text-4xl font-black text-neutral-950">100%</p>
                <h3 className="text-sm font-bold text-neutral-950">Contractual Transparency</h3>
                <p className="text-xs text-neutral-600">Clear milestones, fixed quotations, and complete IP transfer.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 5. FEATURED CLIENT BLUEPRINTS ==================== */}
      <section className="cv-auto py-16 md:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12 md:mb-16">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 bg-neutral-100 px-3.5 py-1 rounded-full border border-neutral-200">
                Proven Track Record
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-950 tracking-tight mt-3">
                Featured Engineering Blueprints
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-2xl font-normal">
                Real-world solutions engineered for real-world enterprise growth. Explore our technical case studies.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-neutral-300 text-xs sm:text-sm font-bold text-neutral-900 hover:bg-neutral-50 active:scale-95 transition min-h-[48px]"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((p: any) => {
              const techStack = Array.isArray(p.tech_stack) 
                ? p.tech_stack 
                : typeof p.tech_stack === 'string' 
                  ? JSON.parse(p.tech_stack) 
                  : [];

              return (
                <div 
                  key={p.id || p.slug}
                  className="group rounded-lg border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-xl hover:border-neutral-950 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Project Image Frame */}
                    <div className="relative rounded-lg overflow-hidden border border-neutral-200 bg-neutral-50 aspect-[16/10] mb-6 group/img">
                      <Image
                        src={p.image_url || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop'}
                        alt={p.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover/img:scale-105"
                      />
                      
                      <div className="absolute top-3 left-3 z-10 flex gap-2">
                        {p.is_concept ? (
                          <span className="text-[10px] font-bold text-neutral-900 bg-neutral-100/95 backdrop-blur-sm border border-neutral-300 px-2.5 py-1 rounded-full">
                            Top Concept Design
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-neutral-900 bg-white/95 backdrop-blur-sm border border-neutral-300 px-2.5 py-1 rounded-full">
                            Live Project
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-bold text-neutral-900 bg-neutral-100 border border-neutral-200 px-2.5 py-0.5 rounded-md uppercase">
                        {p.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-neutral-950 mb-2 group-hover:underline transition line-clamp-2 leading-snug">
                      <Link href={`/portfolio/${p.slug}`}>{p.title}</Link>
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4 font-normal line-clamp-3">
                      {p.description}
                    </p>

                    {p.result && (
                      <div className="p-3 bg-neutral-50 rounded-lg border border-neutral-200 mb-4">
                        <p className="text-[10px] uppercase font-bold text-neutral-500 mb-0.5">Key Result / Feature</p>
                        <p className="text-xs font-black text-neutral-950 line-clamp-1">{p.result}</p>
                      </div>
                    )}
                  </div>

                  <div>
                    {techStack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {techStack.slice(0, 4).map((tech: string) => (
                          <span 
                            key={tech}
                            className="text-[10px] font-bold bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Link
                        href={`/portfolio/${p.slug}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-lg bg-neutral-100 group-hover:bg-neutral-950 group-hover:text-white text-neutral-900 font-bold text-xs transition-colors min-h-[44px]"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      {p.live_url && (
                        <a
                          href={p.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-3 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-xs flex items-center justify-center transition shrink-0 min-h-[44px] min-w-[44px]"
                          title="Open Live Preview"
                          aria-label={`Open live preview of ${p.title}`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 6. SOCIAL PROOF & TESTIMONIALS (WITH AVATARS & MOBILE SLIDER) ==================== */}
      <section className="cv-auto py-16 md:py-24 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 bg-neutral-200/70 px-3.5 py-1 rounded-full border border-neutral-300">
              Verified Client Outcomes
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
              Trusted by Ambitious Founders &amp; Local Market Leaders
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed font-normal">
              Read how our sub-second Next.js web systems and autonomous AI solutions unlock measurable business growth.
            </p>
          </div>

          <TestimonialsSlider />
        </div>
      </section>

      {/* ==================== 7. GORAKHPUR LOCAL BUSINESS DIRECTORY & HUBS ==================== */}
      <section className="cv-auto py-16 md:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 bg-neutral-100 px-3.5 py-1 rounded-full border border-neutral-200">
              Hyperlocal Gorakhpur Services
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
              Dedicated Web &amp; SEO Services for Gorakhpur
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed font-normal">
              Explore specialized regional service hubs engineered to help businesses in Golghar, Civil Lines, Medical Road, and Purvanchal capture 100% of their local digital demand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {/* Local Hub 1 */}
            <Link
              href="/web-development-company-in-gorakhpur"
              className="p-6 sm:p-8 rounded-lg border border-neutral-200/90 bg-white hover:border-neutral-400 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-sm"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-neutral-100 text-neutral-950 border border-neutral-200 flex items-center justify-center mb-6 group-hover:bg-neutral-950 group-hover:text-white transition">
                  <Code2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-neutral-950 mb-2 group-hover:text-neutral-700 transition">
                  Web Development Company in Gorakhpur
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
                  High-speed Next.js websites, custom eCommerce portals, and software for local businesses with guaranteed 100/100 Core Web Vitals and zero plugins.
                </p>
                <div className="text-xs font-bold text-neutral-800 mb-6 flex items-center gap-1 font-mono">
                  Starting at ₹14,999 • 5-7 Days Delivery
                </div>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-white bg-neutral-950 group-hover:bg-neutral-800 px-5 py-3.5 rounded-lg transition text-center justify-center min-h-[48px] shadow-sm">
                <span>View Web Dev Packages</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Local Hub 2 */}
            <Link
              href="/website-designer-in-gorakhpur"
              className="p-6 sm:p-8 rounded-lg border border-neutral-200/90 bg-white hover:border-neutral-400 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-sm"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-neutral-100 text-neutral-950 border border-neutral-200 flex items-center justify-center mb-6 group-hover:bg-neutral-950 group-hover:text-white transition">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-neutral-950 mb-2 group-hover:text-neutral-700 transition">
                  Website Designer in Gorakhpur
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
                  Award-winning mobile-first UI/UX designs, Figma interactive mockups, brand typography, and conversion-focused customer touchpoints.
                </p>
                <div className="text-xs font-bold text-neutral-800 mb-6 flex items-center gap-1 font-mono">
                  Custom UI/UX • 100% Mobile Responsive
                </div>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-white bg-neutral-950 group-hover:bg-neutral-800 px-5 py-3.5 rounded-lg transition text-center justify-center min-h-[48px] shadow-sm">
                <span>Explore Design Packages</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Local Hub 3 */}
            <Link
              href="/seo-services-in-gorakhpur"
              className="p-6 sm:p-8 rounded-lg border border-neutral-200/90 bg-white hover:border-neutral-400 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-sm"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-neutral-100 text-neutral-950 border border-neutral-200 flex items-center justify-center mb-6 group-hover:bg-neutral-950 group-hover:text-white transition">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-neutral-950 mb-2 group-hover:text-neutral-700 transition">
                  SEO Services in Gorakhpur
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
                  Rank #1 on Google Maps (GMB 3-Pack) and Google Search. Drive inbound customer phone calls, store footfall, and high-ticket service leads.
                </p>
                <div className="text-xs font-bold text-neutral-800 mb-6 flex items-center gap-1 font-mono">
                  Top 3 Google Maps Ranking • 30-60 Days
                </div>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-white bg-neutral-950 group-hover:bg-neutral-800 px-5 py-3.5 rounded-lg transition text-center justify-center min-h-[48px] shadow-sm">
                <span>Check Local SEO Plans</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>

          <div className="p-6 rounded-lg bg-neutral-50 border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-neutral-950">
                Latest Gorakhpur Business Guides:
              </h3>
              <p className="text-xs text-neutral-600 mt-0.5">
                Understand accurate pricing benchmarks and retail digital transformation in eastern UP.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/blog/gorakhpur-website-cost-guide"
                className="text-xs font-bold text-neutral-900 bg-white border border-neutral-300 hover:border-neutral-900 px-4 py-3 rounded-lg transition min-h-[48px] inline-flex items-center gap-1.5 shadow-sm active:scale-95"
              >
                <span>Website Cost Guide (2026)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/blog/gorakhpur-retail-ecommerce-guide"
                className="text-xs font-bold text-neutral-900 bg-white border border-neutral-300 hover:border-neutral-900 px-4 py-3 rounded-lg transition min-h-[48px] inline-flex items-center gap-1.5 shadow-sm active:scale-95"
              >
                <span>7 Reasons Retailers Need an Online Store</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/blog/school-college-hospital-website-design-gorakhpur"
                className="text-xs font-bold text-neutral-900 bg-white border border-neutral-300 hover:border-neutral-900 px-4 py-3 rounded-lg transition min-h-[48px] inline-flex items-center gap-1.5 shadow-sm active:scale-95"
              >
                <span>School &amp; Clinic Website Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 8. COMPREHENSIVE FAQS ==================== */}
      <section className="cv-auto py-16 md:py-24 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-neutral-600">
              Clear, transparent answers about our engineering methodology, pricing, timelines, and guarantees.
            </p>
          </div>

          <div className="space-y-4">
            <div className="border border-neutral-200 rounded-lg p-6 bg-white shadow-sm space-y-2">
              <h3 className="text-base font-bold text-neutral-950">
                Q: How long does a website development project take with Prism Web Studio?
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                A: Standard business showcase websites and landing pages are delivered in 5 to 7 working days. Custom e-commerce portals with PhonePe/GPay UPI integration require 10 to 14 days, while complex custom web applications take 2 to 4 weeks with full quality assurance.
              </p>
            </div>

            <div className="border border-neutral-200 rounded-lg p-6 bg-white shadow-sm space-y-2">
              <h3 className="text-base font-bold text-neutral-950">
                Q: Why should businesses choose custom Next.js development over WordPress or Shopify?
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                A: Custom Next.js applications eliminate bloated third-party plugins, security vulnerabilities, and sluggish database queries common in traditional CMS platforms. Next.js delivers sub-500ms load speeds, perfect 99+ Core Web Vitals, complete code ownership, and 3x higher conversion rates without monthly plugin licensing fees.
              </p>
            </div>

            <div className="border border-neutral-200 rounded-lg p-6 bg-white shadow-sm space-y-2">
              <h3 className="text-base font-bold text-neutral-950">
                Q: Does Prism Web Studio offer WhatsApp alerts and AI automation for businesses?
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                A: Yes! We integrate automated WhatsApp lead notifications, 24/7 AI customer inquiry bots, automated CRM customer follow-ups, and instant quotation calculators that save hours of manual operational time.
              </p>
            </div>

            <div className="border border-neutral-200 rounded-lg p-6 bg-white shadow-sm space-y-2">
              <h3 className="text-base font-bold text-neutral-950">
                Q: Who owns the intellectual property and source code of the project?
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                A: You own 100% of the customized frontend source code, visual designs, database schemas, and creative assets upon full milestone payment. We provide complete GitHub repository transfer with zero vendor lock-in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 9. FINAL HIGH-CONVERSION CTA STRIP ==================== */}
      <section className="cv-auto py-16 md:py-24 bg-[#09090B] text-white relative overflow-hidden border-t border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
            Ready to Engineer Your High-Performance Digital Empire?
          </h2>
          <p className="text-neutral-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Stop losing customers to slow, bloated websites. Partner with Prism Web Studio to build modern, conversion-driven web infrastructure designed for measurable growth.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact?type=project"
              className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-950 hover:bg-neutral-100 active:scale-95 font-bold rounded-lg shadow-md transition min-h-[48px] flex items-center justify-center"
            >
              Start Your Project Today
            </Link>
            <a
              href="https://wa.me/918601825502?text=Hello%20Prism%20Web%20Studio,%20I%20am%20interested%20in%20a%20consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 active:scale-95 font-bold rounded-lg shadow-sm transition flex items-center justify-center gap-2 min-h-[48px]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
