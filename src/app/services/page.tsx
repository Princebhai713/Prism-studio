import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Sparkles, PhoneCall, Code2, Cpu, Server, Globe } from 'lucide-react';
import { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Custom Web Development, AI Automation & SaaS Services | India & Global',
  description:
    'Comprehensive digital engineering services for startups and enterprises across India, UAE, US & UK: Custom Next.js web development, autonomous AI automation, multi-tenant SaaS architecture, and UI/UX.',
  alternates: {
    canonical: `${siteConfig.url}/services`,
  },
  keywords: [
    'Custom Next.js Web Development Services',
    'AI Automation Agency India',
    'Next.js Development Agency Global',
    'Full Stack React Development',
    'Custom SaaS Architecture',
    'Web Development Company Dubai UAE',
    'Enterprise Cloud Solutions',
  ],
};

const serviceFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What deliverables are included in Prism Web Studio web development packages?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every project includes custom Figma UI/UX designs, clean modular Next.js/React frontend code, responsive mobile layouts, complete Technical SEO setup (Core Web Vitals 99+, meta tags, sitemaps, JSON-LD schema), SSL certification, analytics integration, and full GitHub repository ownership.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you migrate our existing WordPress or PHP website to Next.js?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We specialize in zero-downtime headless migrations from WordPress, Wix, Shopify, or legacy PHP to Next.js. We preserve your existing SEO rankings, backlink structures, and 301 redirect mappings while drastically slashing load times from 5s to under 0.6s.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you handle project payments and international invoicing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We operate on transparent milestone payments: 50% mobilization deposit upon contract signing and SOW approval, 25% upon visual and interactive design approval, and 25% final balance upon production deployment and source code transfer. Domestic clients can pay via PhonePe, GPay, UPI, or Razorpay; international clients can pay via Stripe, Wise, or Razorpay International.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you sign Non-Disclosure Agreements (NDAs)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We protect all proprietary client concepts, trade secrets, and internal company data under legally enforceable mutual NDAs prior to architectural discussions.',
      },
    },
  ],
};

export default function ServicesPage() {
  return (
    <div className="space-y-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceFaqSchema) }}
      />

      {/* ==================== HERO SECTION ==================== */}
      <section className="pt-20 pb-16 bg-neutral-50/50 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight leading-tight">
            High-Performance Services Engineered to <br />
            <span className="underline decoration-neutral-400 underline-offset-8">Scale Your Revenue</span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto">
            From lightning-fast custom business websites to multi-tenant cloud platforms and autonomous AI support systems — built for ambitious teams across India, UAE, US &amp; UK.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact?type=project"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-neutral-950 text-white font-bold text-sm shadow-sm hover:bg-neutral-800 transition"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#packages"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-neutral-300 text-neutral-900 font-bold text-sm bg-white hover:border-neutral-950 transition"
            >
              View Pricing &amp; Tiers
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== SPECIALIZED PRACTICE PAGES ==================== */}
      <section className="py-12 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/nextjs-development-agency"
              className="group p-5 rounded-lg border border-neutral-200 bg-neutral-50/60 hover:border-neutral-950 hover:bg-white transition flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Global Engineering
                </p>
                <p className="text-sm font-extrabold text-neutral-950 group-hover:underline">
                  Next.js Development Agency
                </p>
                <p className="text-xs text-neutral-600">
                  Next.js 15, React 19, sub-500ms edge apps for US, UK &amp; India startups.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-950 shrink-0 mt-1" />
            </Link>

            <Link
              href="/ai-automation-agency"
              className="group p-5 rounded-lg border border-neutral-200 bg-neutral-50/60 hover:border-neutral-950 hover:bg-white transition flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Revenue &amp; Ops AI
                </p>
                <p className="text-sm font-extrabold text-neutral-950 group-hover:underline">
                  AI Automation Agency
                </p>
                <p className="text-xs text-neutral-600">
                  WhatsApp Cloud API, Claude/GPT-4o agents &amp; CRM workflow automation.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-950 shrink-0 mt-1" />
            </Link>

            <Link
              href="/web-development-company-dubai-uae"
              className="group p-5 rounded-lg border border-neutral-200 bg-neutral-50/60 hover:border-neutral-950 hover:bg-white transition flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Dubai &amp; GCC Desk
                </p>
                <p className="text-sm font-extrabold text-neutral-950 group-hover:underline">
                  Web Development Dubai &amp; UAE
                </p>
                <p className="text-xs text-neutral-600">
                  IST–GST overlap, AED/USD invoicing &amp; live proof with Avadon UAE.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-950 shrink-0 mt-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== 4 DETAILED SERVICE PILLARS ==================== */}
      <section className="py-20 md:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-20">
          {/* Pillar 1: Web Development */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="w-12 h-12 rounded-lg bg-neutral-950 text-white flex items-center justify-center font-bold">
                <Code2 className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950">
                Custom Web Application &amp; Next.js Development
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Traditional WordPress sites struggle with sluggish database bottlenecks and plugin vulnerabilities. We hand-craft custom web platforms using Next.js 15, TypeScript, and Tailwind CSS that render at edge locations worldwide in under 500 milliseconds.
              </p>
              <div className="space-y-2 text-sm text-neutral-700">
                <p className="font-semibold text-neutral-950">What We Deliver:</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-600">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Full Server Components (RSC)</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Perfect 99+ Core Web Vitals</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Headless CMS / Dynamic DB</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Automated XML Sitemaps &amp; Schema</li>
                </ul>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link href="/nextjs-development-agency" className="text-xs font-bold text-neutral-950 hover:underline flex items-center gap-1">
                  Explore Next.js Agency Practice →
                </Link>
                <Link href="/contact?type=project&service=Next.js+Development" className="text-xs font-semibold text-neutral-600 hover:text-neutral-950 hover:underline">
                  Request Custom Blueprint
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 p-8 rounded-lg bg-neutral-50/50 border border-neutral-200 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500">Tech Stack &amp; Architecture</h3>
              <div className="flex flex-wrap gap-2">
                {['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Vercel Edge', 'PostgreSQL', 'Prisma ORM'].map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-semibold text-neutral-800 shadow-sm">{t}</span>
                ))}
              </div>
              <div className="p-4 bg-neutral-100 rounded-lg border border-neutral-200 text-xs text-neutral-800 leading-relaxed">
                <strong>Conversion Impact:</strong> Google research proves that reducing mobile load times by just 0.1s increases retail conversion rates by 8.4%. Our bespoke architectures consistently beat industry benchmarks.
              </div>
            </div>
          </div>

          {/* Pillar 2: AI Automation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 lg:order-2 space-y-4">
              <div className="w-12 h-12 rounded-lg bg-neutral-950 text-white flex items-center justify-center font-bold">
                <Cpu className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950">
                Autonomous AI Systems &amp; Workflow Automation
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Empower your business with domain-specific AI agents that operate around the clock. We build secure Retrieval-Augmented Generation (RAG) knowledge systems that answer complex customer inquiries, pre-qualify leads, and trigger automated backend workflows.
              </p>
              <div className="space-y-2 text-sm text-neutral-700">
                <p className="font-semibold text-neutral-950">What We Deliver:</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-600">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Custom GPT-4o / Claude Agents</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Vector Database Memory (Pinecone)</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Automated Lead Scoring &amp; Routing</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> WhatsApp &amp; Telegram Bot APIs</li>
                </ul>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link href="/ai-automation-agency" className="text-xs font-bold text-neutral-950 hover:underline flex items-center gap-1">
                  Explore AI Automation Practice →
                </Link>
                <Link href="/contact?type=project&service=AI+Automation" className="text-xs font-semibold text-neutral-600 hover:text-neutral-950 hover:underline">
                  Automate Your Operations
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1 p-8 rounded-lg bg-neutral-50/50 border border-neutral-200 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500">AI Stack &amp; Safety Protocols</h3>
              <div className="flex flex-wrap gap-2">
                {['OpenAI API', 'Claude API', 'LangChain', 'FastAPI', 'Pinecone Vector DB', 'Python', 'Webhooks', 'Stripe Sync'].map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-semibold text-neutral-800 shadow-sm">{t}</span>
                ))}
              </div>
              <div className="p-4 bg-neutral-100 rounded-lg border border-neutral-200 text-xs text-neutral-800 leading-relaxed">
                <strong>Operational ROI:</strong> Clients deploying our autonomous triage agents report cutting first-response times from 4 hours to 3 seconds, deflecting 70% of routine tickets while slashing customer support costs.
              </div>
            </div>
          </div>

          {/* Pillar 3: Cloud SaaS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="w-12 h-12 rounded-lg bg-neutral-950 text-white flex items-center justify-center font-bold">
                <Server className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950">
                SaaS Platform Architecture &amp; Cloud DevOps
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Turn your software idea into a resilient, scalable digital enterprise. We architect multi-tenant SaaS backends with strict tenant data isolation, automated billing, role-based access control (RBAC), and serverless auto-scaling.
              </p>
              <div className="space-y-2 text-sm text-neutral-700">
                <p className="font-semibold text-neutral-950">What We Deliver:</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-600">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Multi-Tenant Row-Level Security</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Stripe &amp; Razorpay Billing</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Real-time Websockets &amp; Push</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> 99.9% Uptime Cloud Architecture</li>
                </ul>
              </div>
              <div className="pt-2">
                <Link href="/contact?type=project&service=SaaS+Architecture" className="text-xs font-bold text-neutral-950 hover:underline flex items-center gap-1">
                  Architect Your SaaS →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 p-8 rounded-lg bg-neutral-50/50 border border-neutral-200 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500">Infrastructure &amp; Data Layer</h3>
              <div className="flex flex-wrap gap-2">
                {['PostgreSQL', 'Supabase', 'Redis Cluster', 'AWS S3', 'Docker', 'GitHub Actions', 'Cloudflare CDN'].map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-semibold text-neutral-800 shadow-sm">{t}</span>
                ))}
              </div>
              <div className="p-4 bg-neutral-100 rounded-lg border border-neutral-200 text-xs text-neutral-800 leading-relaxed">
                <strong>Zero Data Leaks:</strong> We implement Row-Level Security at the database kernel level, guaranteeing that tenant A can never inspect tenant B data, even under unexpected application exceptions.
              </div>
            </div>
          </div>

          {/* Pillar 4: UI/UX Design */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 lg:order-2 space-y-4">
              <div className="w-12 h-12 rounded-lg bg-neutral-950 text-white flex items-center justify-center font-bold">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950">
                UI/UX Design Systems &amp; Conversion Optimization
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Design is not decorative art — it is the psychological architecture of conversion. We engineer clean, high-contrast, distraction-free interfaces that guide prospective buyers intuitively toward checkout or inquiry.
              </p>
              <div className="space-y-2 text-sm text-neutral-700">
                <p className="font-semibold text-neutral-950">What We Deliver:</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-600">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Complete Figma Design System</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Mobile UX &amp; Micro-interactions</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Conversion Funnel Diagnostics</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Typography &amp; Color Psychology</li>
                </ul>
              </div>
              <div className="pt-2">
                <Link href="/contact?type=project&service=Website+Redesign" className="text-xs font-bold text-neutral-950 hover:underline flex items-center gap-1">
                  Upgrade Your Brand Design →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1 p-8 rounded-lg bg-neutral-50/50 border border-neutral-200 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-500">Design Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {['Figma', 'Design Tokens', 'Tailwind Grid', 'Framer Motion', 'WCAG 2.1 AA', 'User Testing'].map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-semibold text-neutral-800 shadow-sm">{t}</span>
                ))}
              </div>
              <div className="p-4 bg-neutral-100 rounded-lg border border-neutral-200 text-xs text-neutral-800 leading-relaxed">
                <strong>Human-First Aesthetics:</strong> We avoid jarring neon cyber elements in favor of clean slate backgrounds, crisp typography, and intentional primary accents that project established authority.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PACKAGES & REGIONAL PRICING ==================== */}
      <section id="packages" className="py-20 md:py-24 bg-neutral-50/50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-950 tracking-tight">
              Transparent Engagement Tiers
            </h2>
            <p className="text-base text-neutral-600">
              Clear scope, milestone billing, and 100% GitHub IP ownership. Final quotes depend on technical scope, integrations, and timeline.
            </p>
          </div>

          {/* INDIA PRICING (INR) */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-neutral-200 pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Domestic Market
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-950">
                  India Pricing (INR ₹)
                </h3>
              </div>
              <p className="text-xs font-semibold text-neutral-600">
                Payments via {siteConfig.payments.india} (GPay / PhonePe / UPI)
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Starter INR */}
              <div className="p-8 rounded-lg bg-white border border-neutral-200 shadow-sm flex flex-col justify-between hover:border-neutral-950 hover:shadow-lg transition-all duration-300">
                <div>
                  <h4 className="inline-block text-xs font-bold uppercase tracking-wider text-neutral-700 bg-neutral-100 px-3 py-1 rounded-full border border-neutral-200">
                    Starter Business Website
                  </h4>
                  <div className="mt-4 mb-2">
                    <span className="text-4xl font-black text-neutral-950">₹14,999</span>
                    <span className="text-xs text-neutral-500 font-semibold ml-2">Starting / Scope-based</span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                    Ideal for clinics, shops, schools, and growing Indian businesses seeking a fast, custom website that drives WhatsApp and phone inquiries.
                  </p>
                  <div className="space-y-3 text-xs text-neutral-700 border-t border-neutral-100 pt-6 mb-8">
                    <p className="font-bold text-neutral-950">Package Deliverables:</p>
                    <ul className="space-y-2.5 font-medium">
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Custom 5-Page Next.js Website</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Sub-0.5s Mobile Load Speed</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> WhatsApp Chat &amp; Google Maps Integration</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Foundational Local SEO &amp; Sitemaps</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> 100% Mobile Responsive &amp; 30-Day Warranty</li>
                    </ul>
                  </div>
                </div>
                <Link
                  href="/contact?type=project&country=IN&plan=Starter+Business+Website&price=%E2%82%B914%2C999"
                  className="w-full py-3.5 rounded-lg border border-neutral-300 text-neutral-900 text-center font-bold text-xs hover:border-neutral-950 hover:bg-neutral-50 transition min-h-[44px] flex items-center justify-center"
                >
                  Choose Starter Package
                </Link>
              </div>

              {/* Growth INR */}
              <div className="p-8 rounded-lg bg-neutral-950 text-white border-2 border-neutral-800 shadow-xl flex flex-col justify-between relative md:scale-[1.02] transition-all duration-300">
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white text-neutral-950 text-[11px] font-black px-4 py-1 rounded-full uppercase tracking-wider shadow whitespace-nowrap">
                  Most Popular for Growth
                </span>
                <div>
                  <h4 className="inline-block text-xs font-bold uppercase tracking-wider text-neutral-300 bg-neutral-900 px-3 py-1 rounded-full border border-neutral-800">
                    Growth &amp; AI Business Scaler
                  </h4>
                  <div className="mt-4 mb-2">
                    <span className="text-4xl font-black text-white">₹34,999</span>
                    <span className="text-xs text-neutral-400 font-semibold ml-2">Starting / Scope-based</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed mb-6">
                    Perfect for established brands, e-commerce stores, and clinics needing a database CMS, UPI payments, or AI WhatsApp automation.
                  </p>
                  <div className="space-y-3 text-xs text-neutral-300 border-t border-neutral-800 pt-6 mb-8">
                    <p className="font-bold text-white">Everything in Starter, plus:</p>
                    <ul className="space-y-2.5 font-medium">
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-white shrink-0" /> Up to 12 Custom Dynamic Pages / Storefront</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-white shrink-0" /> AI Customer Support / WhatsApp Lead Bot</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-white shrink-0" /> Database Integration (PostgreSQL / Supabase)</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-white shrink-0" /> Automated Lead Triage &amp; Email Webhooks</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-white shrink-0" /> 60-Day Dedicated Support Warranty</li>
                    </ul>
                  </div>
                </div>
                <Link
                  href="/contact?type=project&country=IN&plan=Growth+%26+AI+Business+Scaler&price=%E2%82%B934%2C999"
                  className="w-full py-3.5 rounded-lg bg-white text-neutral-950 text-center font-black text-xs shadow-md hover:bg-neutral-200 transition min-h-[44px] flex items-center justify-center"
                >
                  Choose Growth &amp; AI Scaler
                </Link>
              </div>

              {/* Enterprise INR */}
              <div className="p-8 rounded-lg bg-white border border-neutral-200 shadow-sm flex flex-col justify-between hover:border-neutral-950 hover:shadow-lg transition-all duration-300">
                <div>
                  <h4 className="inline-block text-xs font-bold uppercase tracking-wider text-neutral-700 bg-neutral-100 px-3 py-1 rounded-full border border-neutral-200">
                    Enterprise Cloud &amp; SaaS
                  </h4>
                  <div className="mt-4 mb-2">
                    <span className="text-4xl font-black text-neutral-950">₹75,000+</span>
                    <span className="text-xs text-neutral-500 font-semibold ml-2">Custom Scope</span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                    For Indian companies launching proprietary software, multi-tenant SaaS tools, custom ERP portals, or deep AI autonomous pipelines.
                  </p>
                  <div className="space-y-3 text-xs text-neutral-700 border-t border-neutral-100 pt-6 mb-8">
                    <p className="font-bold text-neutral-950">Everything in Growth &amp; AI Scaler, plus:</p>
                    <ul className="space-y-2.5 font-medium">
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Multi-Tenant SaaS Architecture &amp; RLS</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Custom LLM RAG Vector Search Engine</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Razorpay / Stripe Subscription Engine</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Multi-Region Cloud Deployment &amp; SLA</li>
                      <li className="flex items-center gap-2"><Check className="w-4 h-4 text-neutral-950 shrink-0" /> Dedicated Technical Lead &amp; NDA</li>
                    </ul>
                  </div>
                </div>
                <Link
                  href="/contact?type=project&country=IN&plan=Enterprise+Cloud+%26+SaaS&price=%E2%82%B975%2C000%2B"
                  className="w-full py-3.5 rounded-lg border border-neutral-300 text-neutral-900 text-center font-bold text-xs hover:border-neutral-950 hover:bg-neutral-50 transition min-h-[44px] flex items-center justify-center"
                >
                  Schedule Architecture Call
                </Link>
              </div>
            </div>
          </div>

          {/* INTERNATIONAL ENGAGEMENT TIERS (USD) */}
          <div className="space-y-6 pt-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-neutral-200 pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" /> US, UK, UAE &amp; Global Clients
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-950">
                  International Engagement Tiers (USD $)
                </h3>
              </div>
              <p className="text-xs font-semibold text-neutral-600">
                Invoicing via Stripe, Wise &amp; Razorpay International
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-7 rounded-lg bg-white border border-neutral-200 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Launch Sprint
                  </p>
                  <p className="text-3xl font-black text-neutral-950">$1,500+</p>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    High-converting Next.js marketing site or corporate flagship with custom Figma UI, Technical SEO, schema, and edge hosting.
                  </p>
                </div>
                <Link
                  href="/contact?type=project&country=US&plan=Global+Launch+Sprint&price=%241%2C500"
                  className="w-full py-3 rounded-lg border border-neutral-300 text-neutral-900 text-center font-bold text-xs hover:border-neutral-950 hover:bg-neutral-50 transition"
                >
                  Request Global Quote
                </Link>
              </div>

              <div className="p-7 rounded-lg bg-white border-2 border-neutral-950 shadow-md flex flex-col justify-between space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-950">
                    Growth Web App &amp; AI
                  </p>
                  <p className="text-3xl font-black text-neutral-950">$3,500+</p>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Dynamic web platform, headless CMS, multilingual/RTL support, Stripe payments, or autonomous AI &amp; WhatsApp automation.
                  </p>
                </div>
                <Link
                  href="/contact?type=project&country=US&plan=Global+Growth+Web+App+%26+AI&price=%243%2C500"
                  className="w-full py-3 rounded-lg bg-neutral-950 text-white text-center font-bold text-xs hover:bg-neutral-800 transition"
                >
                  Book Scope Review
                </Link>
              </div>

              <div className="p-7 rounded-lg bg-white border border-neutral-200 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Custom SaaS &amp; Enterprise
                  </p>
                  <p className="text-3xl font-black text-neutral-950">$8,000+</p>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Multi-tenant SaaS MVP, internal ops platform, custom RAG pipelines, RBAC, audit logs, CI/CD, and mutual NDA with 100% IP transfer.
                  </p>
                </div>
                <Link
                  href="/contact?type=project&country=US&plan=Global+Custom+SaaS+%26+Enterprise&price=%248%2C000"
                  className="w-full py-3 rounded-lg border border-neutral-300 text-neutral-900 text-center font-bold text-xs hover:border-neutral-950 hover:bg-neutral-50 transition"
                >
                  Schedule Architecture Call
                </Link>
              </div>
            </div>

            <p className="text-xs text-neutral-500 text-center">
              All international and domestic quotes are finalized after a free discovery call and written Statement of Work (SOW). AED, GBP &amp; EUR invoicing available.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== SERVICE FAQS ==================== */}
      <section className="py-20 md:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold text-neutral-950">Services &amp; Contracting FAQs</h2>
            <p className="text-sm text-neutral-600">Everything you need to know about working with our engineering team.</p>
          </div>

          <div className="space-y-4">
            <div className="p-6 rounded-lg border border-neutral-200 bg-neutral-50/50 space-y-2">
              <h3 className="text-base font-bold text-neutral-950">Q: What deliverables are included in Prism Web Studio web development packages?</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                A: Every project includes custom Figma UI/UX designs, clean modular Next.js/React frontend code, responsive mobile layouts, complete Technical SEO setup (Core Web Vitals 99+, meta tags, sitemaps, JSON-LD schema), SSL certification, analytics integration, and full GitHub repository ownership.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-neutral-200 bg-neutral-50/50 space-y-2">
              <h3 className="text-base font-bold text-neutral-950">Q: Can you migrate our existing WordPress or PHP website to Next.js?</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                A: Yes. We specialize in zero-downtime headless migrations from WordPress, Wix, Shopify, or legacy PHP to Next.js. We preserve your existing SEO rankings, backlink structures, and 301 redirect mappings while drastically slashing load times from 5s to under 0.6s.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-neutral-200 bg-neutral-50/50 space-y-2">
              <h3 className="text-base font-bold text-neutral-950">Q: How do you handle project payments and international invoicing?</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                A: We operate on transparent milestone payments: 50% mobilization deposit upon contract signing and SOW approval, 25% upon visual and interactive design approval, and 25% final balance upon production deployment and source code transfer. India clients pay via PhonePe, GPay, UPI, or Razorpay; international clients pay via Stripe, Wise, or Razorpay International.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-neutral-200 bg-neutral-50/50 space-y-2">
              <h3 className="text-base font-bold text-neutral-950">Q: Do you sign Non-Disclosure Agreements (NDAs)?</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                A: Yes. We protect all proprietary client concepts, trade secrets, and internal company data under legally enforceable mutual NDAs prior to architectural discussions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BOTTOM CONSULTATION CTA ==================== */}
      <section className="py-20 bg-[#09090B] text-white border-t border-neutral-800">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">Need a Custom Technical Architecture?</h2>
          <p className="text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Every business has unique scaling requirements. Schedule a free 30-minute discovery consultation directly with our lead architect to map your optimal tech stack.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact?type=consultation"
              className="px-8 py-4 rounded-lg bg-white text-neutral-950 font-bold text-sm shadow-lg hover:bg-neutral-100 transition"
            >
              Book Free Discovery Call
            </Link>
            <a
              href={`tel:${siteConfig.phone.e164}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-neutral-700 bg-neutral-900 text-white font-bold text-sm hover:border-neutral-500 transition"
            >
              <PhoneCall className="w-4 h-4 text-white" /> Call: {siteConfig.phone.display}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
