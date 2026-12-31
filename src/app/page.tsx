import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Code2,
  Cpu,
  Sparkles,
  Server,
  Search,
  Phone,
  ExternalLink,
  MapPin,
  Globe2,
  Rocket,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import HeroBentoShowcase from '@/components/home/HeroBentoShowcase';
import HeroQuickQuote from '@/components/home/HeroQuickQuote';
import TestimonialsSlider from '@/components/home/TestimonialsSlider';
import { getProjects } from '@/features/content/actions/content';
import { siteConfig, whatsappUrl } from '@/lib/site-config';

export const revalidate = 3600;

const comparisonRows = [
  {
    parameter: 'Average Page Load Speed',
    prism: '0.3s - 0.7s (Instant Edge Render)',
    legacy: '2.8s - 6.5s (Heavy Database Queries)',
  },
  {
    parameter: 'Google Core Web Vitals Score',
    prism: '98 - 100/100 (Passes All Audits)',
    legacy: '35 - 65/100 (Fails LCP & CLS)',
  },
  {
    parameter: 'Security & Vulnerability Exposure',
    prism: 'Bank-Grade (Static Edge, Zero SQL Risk)',
    legacy: 'High Risk (Vulnerable Plugins & Exploits)',
  },
  {
    parameter: 'Conversion Rate Benchmark',
    prism: '3.8% - 6.2% Average Conversion',
    legacy: '1.1% - 1.8% Standard Industry Average',
  },
  {
    parameter: 'Code & Intellectual Property Ownership',
    prism: '100% Client Owned (Zero License Fees)',
    legacy: 'Platform Lock-In & Mandatory Monthly Add-ons',
  },
  {
    parameter: 'Mobile Fluidity & User Experience',
    prism: 'App-Like Navigation & Instant Caching',
    legacy: 'Sluggish Screen Refreshes & Layout Shifts',
  },
];

const homeFaqs = [
  {
    question: 'How long does a website development project take with Prism Web Studio?',
    answer:
      'Standard business showcase websites and landing pages are delivered in 5 to 7 working days. Custom e-commerce portals with Stripe, Wise, Razorpay International, and UPI / PhonePe integration require 10 to 14 days, while complex custom SaaS and web applications take 2 to 4 weeks with full quality assurance.',
  },
  {
    question: 'Why should businesses choose custom Next.js development over WordPress or Shopify?',
    answer:
      'Custom Next.js applications eliminate bloated third-party plugins, security vulnerabilities, and sluggish database queries common in traditional CMS platforms. Next.js delivers sub-500ms load speeds, 99+ Core Web Vitals, complete code ownership, and up to 3x higher conversion rates without monthly plugin licensing fees.',
  },
  {
    question: 'Which payment gateways do you support for India and international e-commerce?',
    answer:
      'For Indian merchants we integrate Razorpay, PhonePe, Google Pay, and UPI with 0% platform commission. For UAE, US, UK, and global brands we integrate Stripe, Wise & Razorpay International for multi-currency card and bank checkouts.',
  },
  {
    question: 'Does Prism Web Studio offer WhatsApp alerts and AI automation for businesses?',
    answer:
      'Yes! We integrate automated WhatsApp Cloud API lead notifications, 24/7 AI customer inquiry bots, automated CRM customer follow-ups, and instant quotation calculators that save hours of manual operational time.',
  },
  {
    question: 'Who owns the intellectual property and source code of the project?',
    answer:
      'You own 100% of the customized source code, visual designs, database schemas, and creative assets upon full milestone payment. We provide complete GitHub repository transfer with zero vendor lock-in.',
  },
  {
    question: 'Where is Prism Web Studio located and which regions do you serve?',
    answer:
      `Prism Web Studio is headquartered at ${siteConfig.hq.formatted}. We engineer custom web platforms, SaaS applications, and AI automations for clients across India, the United Arab Emirates, the United States, and the United Kingdom.`,
  },
];

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homeFaqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default async function HomePage() {
  const projects = await getProjects();
  const liveProjects = projects.filter((p: any) => !p.is_concept);
  const featuredProjects = (liveProjects.length >= 3 ? liveProjects : projects).slice(0, 3);

  return (
    <div className="space-y-0 bg-white text-neutral-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />

      {/* ==================== 1. HERO SECTION ==================== */}
      <section className="relative pt-16 pb-20 md:pb-24 border-b border-neutral-200/80 bg-gradient-to-b from-neutral-50/80 via-white to-white overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `radial-gradient(#18181b 1.2px, transparent 1.2px), radial-gradient(#71717a 1px, transparent 1px)`,
            backgroundSize: '36px 36px',
            backgroundPosition: '0 0, 18px 18px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-800 text-xs font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-neutral-900 animate-pulse"></span>
                <span>Serving India, UAE, US &amp; UK • HQ: {siteConfig.hq.short}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.12]">
                Custom Next.js, SaaS &amp; <br />
                <span className="text-neutral-950 underline decoration-neutral-300 decoration-2 underline-offset-8">
                  AI Automation Agency
                </span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-2xl font-normal">
                We engineer high-converting Next.js web applications, international e-commerce platforms, and autonomous AI lead systems for ambitious brands across India, UAE, US &amp; UK — with sub-second speed, 99+ Core Web Vitals, and 100% code ownership.
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-neutral-600 pt-1">
                <span className="text-neutral-500">Specialties:</span>
                <Link href="/nextjs-development-agency" className="text-neutral-900 hover:underline">
                  Next.js Development
                </Link>
                <span>•</span>
                <Link href="/ai-automation-agency" className="text-neutral-900 hover:underline">
                  AI Automation
                </Link>
                <span>•</span>
                <Link href="/web-development-company-dubai-uae" className="text-neutral-900 hover:underline">
                  Dubai &amp; UAE Web Dev
                </Link>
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
                  href={`tel:${siteConfig.phone.e164}`}
                  className="inline-flex items-center gap-2 px-6 py-4 text-sm font-bold text-neutral-900 bg-white hover:bg-neutral-50 border border-neutral-300 rounded-lg shadow-sm transition active:scale-95 min-h-[48px]"
                >
                  <Phone className="w-4 h-4 text-neutral-950" />
                  <span>Call: {siteConfig.phone.display}</span>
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

      {/* ==================== 2. CORE CAPABILITIES ==================== */}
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
              We replace bloated WordPress plugins and sluggish CMS templates with clean, modular Next.js architecture built to scale globally.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Service 1 */}
            <Link
              href="/nextjs-development-agency"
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
                  Full-Stack Next.js 15 &amp; SaaS Apps
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-5">
                  Bespoke web applications engineered with Next.js 15, React 19 &amp; TypeScript. Sub-500ms edge rendering, zero database latency, and flawless Core Web Vitals.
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
                <span>Explore Next.js Agency</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Service 2 */}
            <Link
              href="/ai-automation-agency"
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
                  Direct WhatsApp Cloud API integrations, automated lead capture, instant quote calculators, and LLM support workflows that convert visitors around the clock.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['WhatsApp API', 'LLM Agents', 'Lead Webhooks', 'CRM Sync'].map((tag) => (
                    <span key={tag} className="text-[10px] font-bold bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:underline underline-offset-4 min-h-[44px]">
                <span>Explore AI Automation</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Service 3 */}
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
                  Global E-Commerce &amp; Multi-Currency Checkout
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-5">
                  High-scale D2C storefronts powered by Stripe, Wise &amp; Razorpay International alongside UPI / PhonePe. Automated order updates, inventory, and 100% code ownership.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['Stripe / Wise', 'Razorpay Int.', 'UPI / PhonePe', '0% Commission'].map((tag) => (
                    <span key={tag} className="text-[10px] font-bold bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:underline underline-offset-4 min-h-[44px]">
                <span>Explore E-Commerce</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Service 4 */}
            <Link
              href="/web-development-company-dubai-uae"
              className="p-6 sm:p-7 rounded-lg border border-neutral-200/90 bg-white shadow-sm hover:shadow-xl hover:border-neutral-950 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-lg bg-neutral-100 text-neutral-950 border border-neutral-200 flex items-center justify-center group-hover:bg-neutral-950 group-hover:text-white transition duration-200">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-neutral-800 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded-full">
                    UAE &amp; Global
                  </span>
                </div>
                <h3 className="text-xl font-bold text-neutral-950 mb-2 group-hover:text-neutral-700 transition">
                  Enterprise Web &amp; Technical SEO
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-5">
                  International corporate platforms, rich JSON-LD structured data, high-intent keyword architecture, and technical SEO audits engineered for inbound leads.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['Dubai / UAE', 'JSON-LD Schema', 'Lighthouse 100', 'Global SEO'].map((tag) => (
                    <span key={tag} className="text-[10px] font-bold bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:underline underline-offset-4 min-h-[44px]">
                <span>Explore Global Web Dev</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== 3. SINGLE SEMANTIC RESPONSIVE COMPARISON TABLE ==================== */}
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
              Modern search engines and high-intent clients demand sub-second speed, zero security exposure, and strong Core Web Vitals. Here is how our custom Next.js stack compares to standard WordPress and generic page builders.
            </p>
          </div>

          <div className="md:overflow-x-auto md:rounded-lg md:border md:border-neutral-200 md:bg-white md:shadow-sm">
            <table className="w-full text-left border-collapse block md:table">
              <thead className="hidden md:table-header-group">
                <tr className="border-b border-neutral-200 bg-neutral-100 text-xs font-bold uppercase tracking-wider text-neutral-700">
                  <th scope="col" className="py-5 px-6">Benchmark Parameter</th>
                  <th scope="col" className="py-5 px-6 text-neutral-950 bg-neutral-200/50 font-black">
                    Prism Custom Architecture (Next.js)
                  </th>
                  <th scope="col" className="py-5 px-6 text-neutral-600">
                    WordPress / Generic Builders
                  </th>
                </tr>
              </thead>
              <tbody className="block md:table-row-group space-y-4 md:space-y-0 md:divide-y md:divide-neutral-100 text-sm text-neutral-700">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.parameter}
                    className="block md:table-row rounded-lg md:rounded-none border border-neutral-200 md:border-0 bg-white p-4 md:p-0 shadow-sm md:shadow-none"
                  >
                    <th
                      scope="row"
                      className="block md:table-cell pb-2.5 mb-2.5 border-b border-neutral-100 md:border-b-0 md:mb-0 md:py-4 md:px-6 font-extrabold md:font-bold text-sm text-neutral-950"
                    >
                      {row.parameter}
                    </th>
                    <td
                      data-label="Prism Next.js"
                      className="block md:table-cell p-3 mb-2 md:mb-0 rounded-lg md:rounded-none bg-neutral-100/80 md:bg-neutral-50/70 md:py-4 md:px-6 font-bold text-neutral-950 before:content-[attr(data-label)] before:block before:text-[10px] before:uppercase before:tracking-wider before:text-neutral-600 before:mb-1 md:before:content-none"
                    >
                      <span className="inline-flex items-center gap-2 text-xs sm:text-sm">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                        <span>{row.prism}</span>
                      </span>
                    </td>
                    <td
                      data-label="WordPress / Builders"
                      className="block md:table-cell p-3 rounded-lg md:rounded-none bg-neutral-50 md:bg-transparent md:py-4 md:px-6 text-neutral-600 md:text-neutral-500 font-medium text-xs sm:text-sm before:content-[attr(data-label)] before:block before:text-[10px] before:uppercase before:tracking-wider before:text-neutral-500 before:mb-1 md:before:content-none"
                    >
                      {row.legacy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== 4. GLOBAL REACH & ENGINEERING HQ ==================== */}
      <section className="cv-auto py-16 md:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
                Enterprise Standards with Direct Engineering Accountability
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed font-normal">
                Prism Web Studio delivers full-stack web engineering and AI automation for clients across India, the UAE, the United States, and the United Kingdom — operating from our headquarters in {siteConfig.hq.formatted}. Whether launching an international SaaS MVP or scaling an e-commerce flagship, you work directly with senior engineers.
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                International invoicing and milestone payments are supported seamlessly via {siteConfig.payments.global}, as well as {siteConfig.payments.india} for domestic partners.
              </p>
              <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold text-neutral-800">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-neutral-100 border border-neutral-200">
                  <Globe2 className="w-3.5 h-3.5 text-neutral-950 shrink-0" />
                  <span>India, UAE, US &amp; UK</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-neutral-100 border border-neutral-200">
                  <MapPin className="w-3.5 h-3.5 text-neutral-950 shrink-0" />
                  <span>HQ: {siteConfig.hq.short}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-neutral-100 border border-neutral-200">
                  <Rocket className="w-3.5 h-3.5 text-neutral-950 shrink-0" />
                  <span>Stripe, Wise &amp; Razorpay</span>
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

      {/* ==================== 5. FEATURED LIVE CLIENT PROJECTS ==================== */}
      <section className="cv-auto py-16 md:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12 md:mb-16">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 bg-neutral-100 px-3.5 py-1 rounded-full border border-neutral-200">
                Proven Track Record
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-950 tracking-tight mt-3">
                Featured Live Client Projects
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-2xl font-normal">
                Real-world production platforms engineered for clients in Dubai, India, and beyond.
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

      {/* ==================== 6. SOCIAL PROOF & TESTIMONIALS ==================== */}
      <section className="cv-auto py-16 md:py-24 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 bg-neutral-200/70 px-3.5 py-1 rounded-full border border-neutral-300">
              Verified Client Outcomes
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
              Trusted by Ambitious Founders &amp; Global Teams
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed font-normal">
              Read how our sub-second Next.js web systems and AI automation solutions unlock measurable business growth.
            </p>
          </div>

          <TestimonialsSlider />
        </div>
      </section>

      {/* ==================== 7. GLOBAL PILLARS & REGIONAL HUB ==================== */}
      <section className="cv-auto py-16 md:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 bg-neutral-100 px-3.5 py-1 rounded-full border border-neutral-200">
              Specialized Practice Areas
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
              Global Service Pillars &amp; Regional Hub
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed font-normal">
              Dedicated landing hubs for international engineering engagements and our regional office in Gorakhpur, India.
            </p>
          </div>

          {/* Global Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/nextjs-development-agency"
              className="p-6 rounded-lg border border-neutral-200 bg-white hover:border-neutral-950 hover:shadow-lg transition group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center mb-4 group-hover:bg-neutral-950 group-hover:text-white transition">
                  <Code2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-neutral-950 mb-1.5">Next.js Development Agency</h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                  Full-stack SaaS MVPs, App Router migrations, and sub-second marketing platforms for global startups and enterprises.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:underline underline-offset-4">
                <span>Explore Next.js Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              href="/ai-automation-agency"
              className="p-6 rounded-lg border border-neutral-200 bg-white hover:border-neutral-950 hover:shadow-lg transition group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center mb-4 group-hover:bg-neutral-950 group-hover:text-white transition">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-neutral-950 mb-1.5">AI Automation Agency</h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                  Autonomous RAG chatbots, WhatsApp Cloud API lead funnels, and custom LLM workflows built for 24/7 operations.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:underline underline-offset-4">
                <span>Explore AI Automation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              href="/web-development-company-dubai-uae"
              className="p-6 rounded-lg border border-neutral-200 bg-white hover:border-neutral-950 hover:shadow-lg transition group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center mb-4 group-hover:bg-neutral-950 group-hover:text-white transition">
                  <Globe2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-neutral-950 mb-1.5">Web Development Dubai &amp; UAE</h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                  Corporate luxury sites, bilingual English/Arabic portals, and Stripe-ready platforms tailored for Middle East markets.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:underline underline-offset-4">
                <span>Explore UAE Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>

          {/* Compact Regional Hub Strip */}
          <div className="p-5 sm:p-6 rounded-lg bg-neutral-50 border border-neutral-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white border border-neutral-200 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-neutral-950" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-950">Regional Hub — Gorakhpur, India</h3>
                <p className="text-xs text-neutral-600">
                  Dedicated local service pages for businesses operating near our headquarters.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/web-development-company-in-gorakhpur"
                className="text-xs font-bold text-neutral-900 bg-white border border-neutral-300 hover:border-neutral-950 px-3.5 py-2.5 rounded-lg transition min-h-[44px] inline-flex items-center gap-1.5"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Web Dev Gorakhpur</span>
              </Link>
              <Link
                href="/website-designer-in-gorakhpur"
                className="text-xs font-bold text-neutral-900 bg-white border border-neutral-300 hover:border-neutral-950 px-3.5 py-2.5 rounded-lg transition min-h-[44px] inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Website Designer</span>
              </Link>
              <Link
                href="/seo-services-in-gorakhpur"
                className="text-xs font-bold text-neutral-900 bg-white border border-neutral-300 hover:border-neutral-950 px-3.5 py-2.5 rounded-lg transition min-h-[44px] inline-flex items-center gap-1.5"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Local SEO Services</span>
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
              Clear, transparent answers about our engineering methodology, international payments, timelines, and guarantees.
            </p>
          </div>

          <div className="space-y-4">
            {homeFaqs.map((faq) => (
              <div key={faq.question} className="border border-neutral-200 rounded-lg p-6 bg-white shadow-sm space-y-2">
                <h3 className="text-base font-bold text-neutral-950">Q: {faq.question}</h3>
                <p className="text-sm text-neutral-700 leading-relaxed">A: {faq.answer}</p>
              </div>
            ))}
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
            Stop losing customers to slow, bloated websites. Partner with {siteConfig.name} to build modern, conversion-driven web infrastructure designed for measurable global growth.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact?type=project"
              className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-950 hover:bg-neutral-100 active:scale-95 font-bold rounded-lg shadow-md transition min-h-[48px] flex items-center justify-center"
            >
              Start Your Project Today
            </Link>
            <a
              href={whatsappUrl('Hello Prism Web Studio, I am interested in a consultation')}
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
