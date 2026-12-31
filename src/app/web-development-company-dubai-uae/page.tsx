import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
  Building2,
  Clock,
  Globe,
  Languages,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Web Development Company in Dubai & UAE | Next.js & Corporate Sites",
  description:
    "Luxury corporate web development, Next.js platforms & AI automation for Dubai and UAE businesses. Proven live work with Avadon UAE (avadon.ae), 1.5 hr IST–GST overlap, AED/USD invoicing & RTL Arabic support.",
  alternates: {
    canonical: `${siteConfig.url}/web-development-company-dubai-uae`,
  },
  keywords: [
    "Web Development Company Dubai",
    "Web Development Agency UAE",
    "Next.js Agency Dubai",
    "Corporate Website Design Dubai",
    "Arabic RTL Website Development UAE",
    "Custom Web App Development Abu Dhabi",
    "AI Automation Dubai",
  ],
  openGraph: {
    title: "Web Development Company Dubai & UAE | Prism Web Studio",
    description:
      "Fast, luxury corporate websites & custom Next.js applications for Dubai and UAE enterprises. Live proof: Avadon UAE (avadon.ae).",
    url: `${siteConfig.url}/web-development-company-dubai-uae`,
    siteName: siteConfig.name,
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web Development & Digital Engineering for Dubai & UAE",
  serviceType: "Corporate Web Development, Next.js Platforms & RTL Bilingual Websites",
  provider: {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.emails.business,
    telephone: siteConfig.phone.e164,
  },
  areaServed: [
    "Dubai",
    "Abu Dhabi",
    "Sharjah",
    "United Arab Emirates",
  ],
  description:
    "Luxury corporate websites, English/Arabic RTL digital platforms, WhatsApp lead automation, and custom Next.js web applications for Dubai and UAE businesses—with IST–GST timezone overlap and AED/USD invoicing.",
  offers: [
    {
      "@type": "Offer",
      name: "UAE Launch Corporate Website",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: "5500",
        priceCurrency: "AED",
      },
    },
    {
      "@type": "Offer",
      name: "UAE Growth & Bilingual RTL Platform",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: "12800",
        priceCurrency: "AED",
      },
    },
    {
      "@type": "Offer",
      name: "UAE Enterprise Web App & SaaS",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: "29500",
        priceCurrency: "AED",
      },
    },
  ],
};

const faqs = [
  {
    q: "Why do Dubai & UAE companies partner with Prism Web Studio?",
    a: "You get senior Next.js & UI/UX craftsmanship proven in production with UAE clients like Avadon UAE (avadon.ae), full working-day overlap (only a 1.5-hour IST to GST difference), and transparent AED/USD milestone pricing without bloated Dubai agency overheads.",
  },
  {
    q: "Can you build bilingual English and Arabic (RTL) luxury websites?",
    a: "Yes. We engineer true bidirectional layouts (dir='rtl' / dir='ltr'), Arabic-optimized web typography, localized SEO hreflang tags, and clean CMS workflows so your team can update both English and Arabic content effortlessly.",
  },
  {
    q: "How do UAE businesses pay invoices?",
    a: "We issue formal commercial invoices payable in AED or USD via Stripe, Wise, or International Bank Wire—aligned with milestone sign-offs (50% kickoff, 25% staging approval, 25% launch).",
  },
  {
    q: "Can you integrate WhatsApp lead capture for our Dubai sales team?",
    a: "Yes. Since WhatsApp is the primary B2B and B2C sales channel across the UAE, we build instant WhatsApp click-to-chat flows, official WhatsApp Cloud API qualification bots, and CRM routing tailored to your sales reps.",
  },
  {
    q: "Do we own the full website, domain, and source code?",
    a: "100%. Every build is delivered with complete GitHub source code ownership, deployment access, Figma design files, and a mutual NDA protecting your business.",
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

export default function WebDevelopmentDubaiUaePage() {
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
            <Building2 className="w-3.5 h-3.5" />
            Dubai • Abu Dhabi • UAE Desk
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.08]">
            Web Development Built for{" "}
            <span className="underline decoration-neutral-400 underline-offset-8">
              Dubai &amp; UAE Brands
            </span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto">
            Luxury corporate websites, English/Arabic RTL platforms, and custom Next.js web applications for ambitious companies across the Emirates—with only a 1.5-hour IST↔GST timezone difference and clean AED/USD invoicing.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact?type=project&service=UAE+Corporate+Website&country=AE"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-neutral-950 text-white font-bold text-sm hover:bg-neutral-800 transition shadow-sm"
            >
              Request UAE Proposal (AED)
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappUrl(
                "Hi Prism Web Studio, I'm reaching out from the UAE regarding a corporate website / web app project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg border border-neutral-300 bg-white text-neutral-950 font-bold text-sm hover:border-neutral-950 transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp UAE Desk
            </a>
          </div>
        </div>
      </section>

      {/* ==================== FLAGSHIP LIVE PROOF: AVADON UAE ==================== */}
      <section className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-lg bg-neutral-950 text-white border border-neutral-800 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                Flagship Live Corporate Proof • United Arab Emirates
              </p>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Avadon UAE
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Designed, engineered, and launched for the UAE market—Avadon UAE (avadon.ae) demonstrates our standard for executive corporate aesthetics, razor-sharp mobile responsiveness, sub-second edge speed, and inquiry-first conversion flow.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  "Corporate Positioning",
                  "Sub-Second Edge Load",
                  "Mobile-First Luxury UI",
                  "SEO & Schema Ready",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-700 text-xs font-semibold text-neutral-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="https://avadon.ae/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-neutral-950 font-bold text-xs hover:bg-neutral-200 transition"
                >
                  Visit Live Site: avadon.ae
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/contact?type=project&country=AE&service=UAE+Corporate+Website"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-neutral-700 text-white font-bold text-xs hover:border-neutral-400 transition"
                >
                  Build Something Similar
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                { label: "Live Domain", value: "avadon.ae" },
                { label: "Market", value: "Dubai & UAE" },
                { label: "Time Overlap", value: "1.5 hr offset" },
                { label: "IP Ownership", value: "100% Client" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 rounded-lg bg-neutral-900 border border-neutral-800 space-y-1"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                    {stat.label}
                  </p>
                  <p className="text-lg font-black text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== WHY UAE COMPANIES CHOOSE US ==================== */}
      <section className="py-20 bg-neutral-50/60 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Built for GCC Business Reality
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950">
              Same Working Day. Global Engineering Quality.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: "1.5-Hour IST ↔ GST Overlap",
                desc: "When it is 9:00 AM in Dubai, it is 10:30 AM at our engineering desk. Real-time Slack, WhatsApp, and Google Meet collaboration across your entire workday.",
              },
              {
                icon: Languages,
                title: "Bilingual English & Arabic (RTL)",
                desc: "Clean bidirectional UI architecture, refined Arabic typography, localized metadata, and hreflang SEO built properly from day one—not bolted on.",
              },
              {
                icon: ShieldCheck,
                title: "Stripe, Wise & AED Invoicing",
                desc: "Clean commercial contracting, mutual NDAs, milestone billing, and effortless cross-border settlement in AED or USD via Stripe, Wise, or Wire.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-7 rounded-lg bg-white border border-neutral-200 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-neutral-950 text-white flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-neutral-950">{item.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== AED / USD PRICING ==================== */}
      <section className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" /> UAE Engagement Tiers
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950">
              Transparent AED &amp; USD Pricing
            </h2>
            <p className="text-sm text-neutral-600">
              Payable via Stripe, Wise, or International Wire. Final scope confirmed after a free discovery call.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Corporate Launch",
                aed: "AED 5,500+",
                usd: "$1,500+",
                desc: "Executive corporate website in Next.js 15 with luxury monochrome/brand UI, Technical SEO, and WhatsApp lead routing.",
                features: [
                  "Custom Figma UI/UX",
                  "Sub-500ms global edge hosting",
                  "Local UAE SEO & schema",
                ],
                href: "/contact?type=project&country=AE&plan=UAE+Corporate+Launch&price=AED+5%2C500",
              },
              {
                name: "Growth & Bilingual RTL",
                aed: "AED 12,800+",
                usd: "$3,500+",
                desc: "Dynamic multi-page platform, optional English/Arabic RTL support, CMS/database, and AI WhatsApp lead qualification.",
                features: [
                  "Full English / Arabic RTL toggle",
                  "Headless CMS & lead analytics",
                  "WhatsApp Cloud API / AI bot ready",
                ],
                featured: true,
                href: "/contact?type=project&country=AE&plan=UAE+Growth+%26+RTL+Platform&price=AED+12%2C800",
              },
              {
                name: "Enterprise Web App & SaaS",
                aed: "AED 29,500+",
                usd: "$8,000+",
                desc: "Custom portals, real estate / logistics platforms, multi-tenant SaaS MVPs, Stripe billing, and full NDA + IP handover.",
                features: [
                  "PostgreSQL, RLS & role-based auth",
                  "Stripe / Wise / payment gateways",
                  "100% GitHub IP transfer",
                ],
                href: "/contact?type=project&country=AE&plan=UAE+Enterprise+Web+App&price=AED+29%2C500",
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`p-8 rounded-lg flex flex-col justify-between space-y-6 ${
                  tier.featured
                    ? "bg-neutral-950 text-white border-2 border-neutral-800 shadow-xl"
                    : "bg-neutral-50/50 text-neutral-950 border border-neutral-200 shadow-sm"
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
                    <span className="text-3xl font-black">{tier.aed}</span>
                    <span
                      className={`text-xs font-semibold ${
                        tier.featured ? "text-neutral-400" : "text-neutral-500"
                      }`}
                    >
                      / {tier.usd}
                    </span>
                  </div>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      tier.featured ? "text-neutral-300" : "text-neutral-600"
                    }`}
                  >
                    {tier.desc}
                  </p>
                  <ul
                    className={`space-y-2 pt-3 border-t ${
                      tier.featured ? "border-neutral-800" : "border-neutral-200"
                    }`}
                  >
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs font-medium">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 ${
                            tier.featured ? "text-white" : "text-neutral-950"
                          }`}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={tier.href}
                  className={`w-full py-3.5 rounded-lg text-center text-xs font-bold transition ${
                    tier.featured
                      ? "bg-white text-neutral-950 hover:bg-neutral-200"
                      : "border border-neutral-300 bg-white text-neutral-950 hover:border-neutral-950"
                  }`}
                >
                  Request AED Quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FAQs ==================== */}
      <section className="py-20 bg-neutral-50/60 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-8">
          <h2 className="text-3xl font-extrabold text-center text-neutral-950">
            Dubai &amp; UAE Engagement FAQs
          </h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="p-6 rounded-lg border border-neutral-200 bg-white space-y-2"
              >
                <h3 className="text-base font-bold text-neutral-950">{item.q}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-neutral-700">
            <Link
              href="/nextjs-development-agency"
              className="hover:text-neutral-950 hover:underline"
            >
              Next.js Development Agency →
            </Link>
            <Link href="/ai-automation-agency" className="hover:text-neutral-950 hover:underline">
              AI Automation Agency →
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
            Launch Your Dubai Corporate Flagship Faster
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Book a discovery call during UAE business hours or send your brief on WhatsApp for a tailored AED proposal within 24 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact?type=project&country=AE&service=UAE+Corporate+Website"
              className="px-8 py-4 rounded-lg bg-white text-neutral-950 font-bold text-sm hover:bg-neutral-200 transition"
            >
              Get Your AED Proposal
            </Link>
            <a
              href={whatsappUrl(
                "Hi Prism Web Studio, I'd like to discuss a website or AI project for my UAE business."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg border border-neutral-700 bg-neutral-900 text-white font-bold text-sm hover:border-neutral-500 transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp UAE Desk
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
