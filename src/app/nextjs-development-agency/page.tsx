import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
  Code2,
  ShieldCheck,
  Zap,
  Globe,
  GitBranch,
  Clock,
  ExternalLink,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Next.js Development Agency | React 19 & TypeScript for Startups",
  description:
    "Senior Next.js 15 & React 19 development agency for US, UK, UAE & India startups. Sub-500ms edge rendering, 99+ Core Web Vitals, 100% GitHub IP transfer, NDA & async timezone overlap.",
  alternates: {
    canonical: `${siteConfig.url}/nextjs-development-agency`,
  },
  keywords: [
    "Next.js Development Agency",
    "Next.js 15 Agency",
    "React 19 Development Company",
    "Hire Next.js Developers India",
    "TypeScript Web Application Agency",
    "Next.js SaaS Development",
    "Headless WordPress to Next.js Migration",
  ],
  openGraph: {
    title: "Next.js Development Agency | Prism Web Studio",
    description:
      "Production-grade Next.js 15, React 19 & TypeScript engineering with sub-500ms edge rendering, 100% IP transfer, and transparent USD/INR tiers.",
    url: `${siteConfig.url}/nextjs-development-agency`,
    siteName: siteConfig.name,
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Next.js Development Agency Services",
  serviceType: "Custom Next.js 15, React 19 & TypeScript Web Engineering",
  provider: {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.emails.business,
    telephone: siteConfig.phone.e164,
  },
  areaServed: [
    "United States",
    "United Kingdom",
    "United Arab Emirates",
    "India",
    "European Union",
  ],
  description:
    "End-to-end Next.js 15 App Router, React 19 Server Components, TypeScript, and PostgreSQL web engineering with sub-500ms global edge rendering and 99+ Core Web Vitals.",
  offers: [
    {
      "@type": "Offer",
      name: "Launch Marketing Site (Global)",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: "1500",
        priceCurrency: "USD",
      },
    },
    {
      "@type": "Offer",
      name: "Growth Web App & CMS (Global)",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: "3500",
        priceCurrency: "USD",
      },
    },
    {
      "@type": "Offer",
      name: "Custom SaaS & Platform (Global)",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: "8000",
        priceCurrency: "USD",
      },
    },
  ],
};

const faqs = [
  {
    q: "Do we get 100% source code and GitHub IP ownership?",
    a: "Yes. Every commit is pushed directly to a repository under your GitHub organization (or transferred upon final milestone completion). You retain 100% intellectual property, Figma files, environment docs, and deployment keys with zero vendor lock-in.",
  },
  {
    q: "How do you manage timezone overlap for US, UK, and UAE startups?",
    a: "Our engineering team operates on async-first workflows (Loom demos, Linear/GitHub PR reviews, daily Slack updates) with live meeting overlap for IST (full day), GST/Dubai (only 1.5 hr offset), GMT/London (morning overlap), and EST/New York (morning EST overlap).",
  },
  {
    q: "Can you migrate our slow WordPress, Webflow, or legacy React SPA to Next.js 15?",
    a: "Yes. We execute zero-downtime migrations preserving URL structures, canonical tags, metadata, backlinks, and 301 redirect mappings while improving Core Web Vitals to 95–100 and cutting TTFB below 500ms.",
  },
  {
    q: "Do you sign mutual NDAs before technical scoping?",
    a: "Yes. We sign legally enforceable mutual NDAs before reviewing proprietary repositories, product roadmaps, or investor decks.",
  },
  {
    q: "How are international invoices and milestone payments handled?",
    a: "We work on milestone-based billing (50% kickoff, 25% staging review, 25% production launch). Global clients can pay via Stripe, Wise, or International Wire in USD, AED, GBP, or EUR; India clients can pay via Razorpay, PhonePe, or UPI.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const liveProof = [
  {
    name: "Avadon UAE",
    region: "Dubai, UAE",
    category: "Corporate Web Platform",
    url: "https://avadon.ae/",
    summary:
      "Luxury corporate digital flagship built for UAE decision-makers with crisp typography, mobile-first conversion architecture, and global edge speed.",
  },
  {
    name: "Sygnus Electrik",
    region: "India / Global",
    category: "Industrial & Electrical Engineering",
    url: "/projects",
    summary:
      "High-speed catalog and technical lead-generation platform replacing slow legacy pages with instant navigation and structured SEO schema.",
  },
  {
    name: "Janayush Health",
    region: "India",
    category: "Healthcare & Patient Acquisition",
    url: "/projects",
    summary:
      "Conversion-engineered healthcare web experience with streamlined WhatsApp booking flows, trust architecture, and sub-second mobile rendering.",
  },
];

export default function NextjsDevelopmentAgencyPage() {
  return (
    <div className="w-full bg-white text-neutral-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ==================== HERO ==================== */}
      <section className="pt-20 pb-16 bg-neutral-50/60 border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-300 bg-white text-xs font-bold uppercase tracking-wider text-neutral-700">
            <Code2 className="w-3.5 h-3.5" />
            Next.js 15 • React 19 • TypeScript
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.08]">
            The Next.js Development Agency Built for{" "}
            <span className="underline decoration-neutral-400 underline-offset-8">
              Speed &amp; Scale
            </span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto">
            We partner with funded startups, agencies, and growth brands across the US, UK, UAE &amp; India to ship sub-500ms edge web apps, marketing flagships, and multi-tenant SaaS products—with 100% GitHub IP ownership.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact?type=project&service=Next.js+Development&country=US"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-neutral-950 text-white font-bold text-sm hover:bg-neutral-800 transition shadow-sm"
            >
              Start Your Next.js Build
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappUrl(
                "Hi Prism Web Studio, I'm looking for a Next.js 15 development partner. Can we discuss scope and timeline?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg border border-neutral-300 bg-white text-neutral-950 font-bold text-sm hover:border-neutral-950 transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp an Architect
            </a>
          </div>

          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto text-left">
            {[
              { metric: "<500ms", label: "Edge TTFB Target" },
              { metric: "99+", label: "Core Web Vitals" },
              { metric: "100%", label: "GitHub IP Transfer" },
              { metric: "NDA", label: "Mutual Protection" },
            ].map((item) => (
              <div
                key={item.label}
                className="p-4 rounded-lg bg-white border border-neutral-200"
              >
                <p className="text-2xl font-black text-neutral-950">{item.metric}</p>
                <p className="text-xs font-medium text-neutral-600 mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CORE CAPABILITIES ==================== */}
      <section className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Engineering Standards
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950">
              Modern Full-Stack Next.js Without Agency Bloat
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Work directly with senior engineers—no account-manager telephone games, no fragile WordPress plugins, and no bloated client bundles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "Sub-500ms Edge Rendering",
                desc: "React 19 Server Components, streaming SSR, ISR caching, and edge deployments on Vercel or Cloudflare so every route feels instant globally.",
                points: [
                  "Next.js 15 App Router & RSC",
                  "Optimized fonts, images & zero CLS",
                  "Technical SEO & JSON-LD automation",
                ],
              },
              {
                icon: GitBranch,
                title: "Clean TypeScript Architecture",
                desc: "Strict type safety across database schemas, Server Actions, API routes, and UI components—built so your in-house team can scale it effortlessly.",
                points: [
                  "PostgreSQL, Prisma / Supabase RLS",
                  "PR-based workflow & CI checks",
                  "100% repo transfer & handover docs",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Enterprise Trust & Compliance",
                desc: "Built for founders and CTOs who need predictable delivery, confidentiality, and clean commercial contracting across borders.",
                points: [
                  "Mutual NDA prior to discovery",
                  "Role-based access & audit-ready auth",
                  "Stripe, Wise & Razorpay invoicing",
                ],
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-7 rounded-lg border border-neutral-200 bg-neutral-50/50 space-y-4"
              >
                <div className="w-10 h-10 rounded-lg bg-neutral-950 text-white flex items-center justify-center">
                  <card.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-neutral-950">{card.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {card.desc}
                </p>
                <ul className="space-y-2 pt-2 border-t border-neutral-200">
                  {card.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2 text-xs font-medium text-neutral-800"
                    >
                      <Check className="w-3.5 h-3.5 text-neutral-950 shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== LIVE PROOF ==================== */}
      <section className="py-20 bg-neutral-50/60 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Production Proof
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-neutral-950">
                Shipped in Production, Not Slide Decks
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-bold text-neutral-950 hover:underline inline-flex items-center gap-1"
            >
              View All Case Studies <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {liveProof.map((item) => {
              const isExternal = item.url.startsWith("http");
              return (
                <div
                  key={item.name}
                  className="p-6 rounded-lg bg-white border border-neutral-200 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                      <span>{item.category}</span>
                      <span>{item.region}</span>
                    </div>
                    <h3 className="text-xl font-black text-neutral-950">{item.name}</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  {isExternal ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 hover:underline"
                    >
                      Visit Live Site <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={item.url}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 hover:underline"
                    >
                      Inspect Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== ASYNC TIMEZONE OVERLAP ==================== */}
      <section className="py-16 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Global Collaboration
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950">
                Async-First Workflow With Live Overlap
              </h2>
            </div>
            <p className="text-xs text-neutral-600 max-w-md">
              Every sprint ships with Loom walkthroughs, staging preview URLs, and direct Slack/WhatsApp access to the lead engineer.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { zone: "IST (India)", offset: "HQ Base", window: "9:30 AM – 7:30 PM IST" },
              { zone: "GST (Dubai / UAE)", offset: "Only 1.5 hr behind", window: "8:00 AM – 6:00 PM GST" },
              { zone: "GMT (UK / Europe)", offset: "Live morning overlap", window: "8:00 AM – 2:00 PM GMT" },
              { zone: "EST (US East Coast)", offset: "Daily standup window", window: "7:30 AM – 10:30 AM EST" },
            ].map((tz) => (
              <div
                key={tz.zone}
                className="p-5 rounded-lg border border-neutral-200 bg-neutral-50/50 space-y-1"
              >
                <p className="text-sm font-extrabold text-neutral-950">{tz.zone}</p>
                <p className="text-xs font-semibold text-neutral-700">{tz.offset}</p>
                <p className="text-xs text-neutral-500">{tz.window}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== STARTING TIERS (USD & INR) ==================== */}
      <section className="py-20 bg-neutral-50/60 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" /> Transparent Starting Tiers
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950">
              USD &amp; INR Engagement Models
            </h2>
            <p className="text-sm text-neutral-600">
              Scope-based fixed milestones. No surprise retainers. Final quote confirmed after discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Launch Marketing Site",
                usd: "$1,500+",
                inr: "₹14,999+",
                desc: "High-speed Next.js 15 marketing flagship with custom UI, Technical SEO, schema, and edge deployment.",
                cta: "/contact?type=project&service=Next.js+Development&plan=Launch+Marketing+Site&price=%241%2C500&country=US",
              },
              {
                name: "Growth Web App & CMS",
                usd: "$3,500+",
                inr: "₹34,999+",
                desc: "Dynamic multi-page platform, headless CMS/PostgreSQL, lead pipelines, auth, and analytics instrumentation.",
                featured: true,
                cta: "/contact?type=project&service=Next.js+Development&plan=Growth+Web+App+%26+CMS&price=%243%2C500&country=US",
              },
              {
                name: "Custom SaaS / Platform",
                usd: "$8,000+",
                inr: "₹75,000+",
                desc: "Multi-tenant SaaS MVP, RLS database isolation, Stripe/Razorpay billing, RBAC, and CI/CD handover.",
                cta: "/contact?type=project&service=SaaS+Architecture&plan=Custom+SaaS+%26+Platform&price=%248%2C000&country=US",
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`p-8 rounded-lg flex flex-col justify-between space-y-6 ${
                  tier.featured
                    ? "bg-neutral-950 text-white border-2 border-neutral-800 shadow-xl"
                    : "bg-white text-neutral-950 border border-neutral-200 shadow-sm"
                }`}
              >
                <div className="space-y-3">
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${
                      tier.featured ? "text-neutral-300" : "text-neutral-500"
                    }`}
                  >
                    {tier.name}
                  </p>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl font-black">{tier.usd}</span>
                    <span
                      className={`text-xs font-semibold ${
                        tier.featured ? "text-neutral-400" : "text-neutral-500"
                      }`}
                    >
                      Global / {tier.inr} India
                    </span>
                  </div>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      tier.featured ? "text-neutral-300" : "text-neutral-600"
                    }`}
                  >
                    {tier.desc}
                  </p>
                </div>
                <Link
                  href={tier.cta}
                  className={`w-full py-3.5 rounded-lg text-center text-xs font-bold transition ${
                    tier.featured
                      ? "bg-white text-neutral-950 hover:bg-neutral-200"
                      : "border border-neutral-300 text-neutral-950 hover:border-neutral-950 hover:bg-neutral-50"
                  }`}
                >
                  Request Scope &amp; Timeline
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FAQs ==================== */}
      <section className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold text-neutral-950">
              Next.js Engagement FAQs
            </h2>
            <p className="text-sm text-neutral-600">
              Straight answers on IP, NDAs, timezones, and migrations.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="p-6 rounded-lg border border-neutral-200 bg-neutral-50/50 space-y-2"
              >
                <h3 className="text-base font-bold text-neutral-950">{item.q}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-neutral-700">
            <Link href="/ai-automation-agency" className="hover:text-neutral-950 hover:underline">
              AI Automation Agency →
            </Link>
            <Link
              href="/web-development-company-dubai-uae"
              className="hover:text-neutral-950 hover:underline"
            >
              Web Development Dubai &amp; UAE →
            </Link>
            <Link href="/services" className="hover:text-neutral-950 hover:underline">
              All Services &amp; Pricing →
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== BOTTOM CTA ==================== */}
      <section className="py-20 bg-[#09090B] text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Ship a Faster Next.js Product?
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Share your repo, Figma file, or product brief. We respond within one business day with a clear architecture plan and fixed milestone estimate.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact?type=project&service=Next.js+Development"
              className="px-8 py-4 rounded-lg bg-white text-neutral-950 font-bold text-sm hover:bg-neutral-200 transition"
            >
              Start Your Project
            </Link>
            <a
              href={whatsappUrl(
                "Hi Prism Web Studio, I'd like to schedule a Next.js architecture review."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg border border-neutral-700 bg-neutral-900 text-white font-bold text-sm hover:border-neutral-500 transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
