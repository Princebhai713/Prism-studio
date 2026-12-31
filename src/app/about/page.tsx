import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import {
  CheckCircle2,
  MapPin,
  Phone,
  ArrowRight,
  ShieldCheck,
  Zap,
  Code2,
  Users,
  Award,
  Building2,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us | India & Global Next.js, SaaS & AI Engineering Studio",
  description:
    "Learn about Prism Web Studio, founded by Prince Yadav. Headquartered in Gorakhpur, India, we engineer sub-second Next.js websites, multi-tenant SaaS platforms, and AI automation systems for clients across India, UAE, US & UK.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.name}`,
    description:
      "Custom Next.js, SaaS, and AI automation engineering studio headquartered in Gorakhpur, India, serving clients across India, UAE, US, and UK.",
    mainEntity: {
      "@type": ["Organization", "ProfessionalService"],
      name: siteConfig.name,
      founder: {
        "@type": "Person",
        name: siteConfig.founder.name,
        jobTitle: siteConfig.founder.jobTitle,
        url: siteConfig.founder.url,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.hq.streetAddress,
        addressLocality: siteConfig.hq.addressLocality,
        addressRegion: siteConfig.hq.addressRegion,
        postalCode: siteConfig.hq.postalCode,
        addressCountry: siteConfig.hq.addressCountry,
      },
      telephone: siteConfig.phone.e164,
      email: siteConfig.emails.business,
      url: siteConfig.url,
    },
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      {/* 1. HERO SECTION */}
      <section className="pt-24 pb-16 bg-neutral-50/50 border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-neutral-800 text-xs font-semibold">
            <MapPin className="w-3.5 h-3.5 text-neutral-950" />
            <span>Headquartered in {siteConfig.hq.short} · Serving India, UAE, US &amp; UK</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight leading-[1.15]">
            Engineering Modern Digital Products for <br />
            <span className="underline decoration-neutral-400 underline-offset-8">
              India &amp; Global Markets
            </span>
          </h1>

          <p className="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-3xl mx-auto">
            Prism Web Studio is an engineering-first digital studio headquartered in Gorakhpur, India. We build sub-second Next.js applications, multi-tenant SaaS platforms, and autonomous AI automation systems for ambitious teams across India, the UAE, the United States, and the United Kingdom.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact?type=project"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-neutral-950 text-white font-bold text-sm shadow-sm hover:bg-neutral-800 transition"
            >
              <span>Start a Project with Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${siteConfig.phone.e164}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-neutral-300 text-neutral-900 font-bold text-sm bg-white hover:border-neutral-950 transition"
            >
              <Phone className="w-4 h-4 text-neutral-950" />
              <span>Call: {siteConfig.phone.display}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. THE FOUNDER'S STORY: WHY PRISM WAS BORN */}
      <section className="py-20 md:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-600 bg-neutral-100 px-3 py-1 rounded-full border border-neutral-200">
              Founder &amp; Engineering Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-950 tracking-tight">
              Why We Rejected the &quot;Template Agency&quot; Model
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6 text-neutral-700 text-base leading-relaxed">
              <p>
                In 2023, while advising founders and established business owners across <strong>India and international markets</strong>, we noticed a deeply frustrating trend:
              </p>
              <blockquote className="p-6 bg-neutral-50 rounded-lg border-l-4 border-neutral-950 text-neutral-900 font-medium italic">
                &quot;Growth-stage businesses were paying ₹25,000 to ₹50,000 — or thousands of dollars abroad — to agencies that delivered slow, bloated WordPress themes taking 6 to 8 seconds to load on mobile. When traffic scaled or custom workflows were needed, the site broke down completely.&quot;
              </blockquote>
              <p>
                Most agencies operate as middlemen—they buy a generic $15 template from overseas marketplaces, install 35 bloated plugins, and hand over a slow, insecure website. The moment a client asks for a custom feature—like WhatsApp AI automation, multi-tenant SaaS billing, or real-time dashboards—the template breaks down completely.
              </p>
              <p>
                <strong>We founded Prism Web Studio to change this permanently.</strong>
              </p>
              <p>
                We do not sell pre-made WordPress templates or drag-and-drop page builders. Instead, our engineering team hand-codes every website using <strong>Next.js 15, React 19, TypeScript, and modern edge cloud databases (PostgreSQL/Supabase)</strong>. The result? A website that opens in <strong>under 0.5 seconds</strong> on Jio and Airtel 4G networks, ranks naturally on Google, and converts visitors into phone calls and WhatsApp inquiries.
              </p>
            </div>

            <div className="lg:col-span-4 p-8 rounded-lg bg-neutral-950 text-white border border-neutral-800 space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">
                  Lead Systems Architect
                </span>
                <h3 className="text-2xl font-black text-white">Prince Yadav</h3>
                <p className="text-xs text-neutral-400">Founder &amp; Technical Director</p>
              </div>

              <div className="space-y-3 text-xs text-neutral-300 border-t border-neutral-800 pt-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>Full Next.js 15 &amp; Distributed Systems Background</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>India-HQ Studio Delivering to Global Teams</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>Direct Personal Technical Supervision on Every Client Build</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact?type=consultation"
                  className="w-full py-3 bg-white text-neutral-950 hover:bg-neutral-200 text-center text-xs font-bold rounded-lg transition block"
                >
                  Schedule Founder Consultation →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE PRINCIPLES: HOW WE OPERATE */}
      <section className="py-20 md:py-24 bg-neutral-50/50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-600 bg-neutral-100 px-3 py-1 rounded-full border border-neutral-200">
              Non-Negotiable Standards
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
              The 4 Engineering Pillars of Prism Web Studio
            </h2>
            <p className="text-base text-neutral-600">
              Every single line of code and design blueprint we deliver is governed by four strict promises to our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 bg-white rounded-lg border border-neutral-200 shadow-sm space-y-4 hover:border-neutral-950 transition-all">
              <div className="w-12 h-12 rounded-lg bg-neutral-950 text-white flex items-center justify-center font-bold">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950">Sub-0.5s Edge Speed</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                We pre-render all content and distribute it across global edge nodes in Mumbai and Delhi. Your website loads instantly even on weak 4G mobile data in rural Purvanchal.
              </p>
            </div>

            <div className="p-8 bg-white rounded-lg border border-neutral-200 shadow-sm space-y-4 hover:border-neutral-950 transition-all">
              <div className="w-12 h-12 rounded-lg bg-neutral-950 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950">100% Code Ownership</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                You never get locked into our agency. We transfer the entire clean GitHub codebase, domain records, and cloud hosting accounts directly to you upon final handover.
              </p>
            </div>

            <div className="p-8 bg-white rounded-lg border border-neutral-200 shadow-sm space-y-4 hover:border-neutral-950 transition-all">
              <div className="w-12 h-12 rounded-lg bg-neutral-950 text-white flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950">Hyperlocal Search Dominance</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                We embed localized JSON-LD schema, Google Business Profile (GMB) synchronization, and geo-targeted keywords so nearby customers in Gorakhpur find you first.
              </p>
            </div>

            <div className="p-8 bg-white rounded-lg border border-neutral-200 shadow-sm space-y-4 hover:border-neutral-950 transition-all">
              <div className="w-12 h-12 rounded-lg bg-neutral-950 text-white flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950">Direct Engineer Access</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                No tickets that disappear into a void. You have direct phone, video, and WhatsApp access to our senior engineering team from our Gorakhpur HQ across IST, GST, GMT, and EST overlap hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PHYSICAL PRESENCE & OFFICES */}
      <section className="py-20 md:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-600 bg-neutral-100 px-3 py-1 rounded-full border border-neutral-200">
              Headquarters &amp; Reach
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
              One Headquarters. Global Delivery.
            </h2>
            <p className="text-base text-neutral-600">
              Operating from a single engineering headquarters in Gorakhpur, India, with seamless remote delivery across four continents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-lg bg-neutral-50 border border-neutral-200 space-y-4 hover:border-neutral-950 transition-all">
              <span className="text-xs font-bold text-neutral-900 uppercase tracking-widest block">
                Global Headquarters
              </span>
              <h3 className="text-2xl font-bold text-neutral-950">Gorakhpur, India HQ</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {siteConfig.hq.formatted}.
              </p>
              <div className="pt-2 text-xs text-neutral-500 font-medium">
                Core hub for architecture, Next.js engineering, and in-person client workshops.
              </div>
            </div>

            <div className="p-8 rounded-lg bg-neutral-50 border border-neutral-200 space-y-4 hover:border-neutral-950 transition-all">
              <span className="text-xs font-bold text-neutral-900 uppercase tracking-widest block">
                Core Capabilities
              </span>
              <h3 className="text-2xl font-bold text-neutral-950">Full-Stack &amp; AI Systems</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Custom Next.js 15 platforms, multi-tenant SaaS products, WhatsApp AI automation, and technical SEO &amp; GEO architecture.
              </p>
              <div className="pt-2 text-xs text-neutral-500 font-medium">
                Payments: {siteConfig.payments.india} · {siteConfig.payments.global}.
              </div>
            </div>

            <div className="p-8 rounded-lg bg-neutral-50 border border-neutral-200 space-y-4 hover:border-neutral-950 transition-all">
              <span className="text-xs font-bold text-neutral-900 uppercase tracking-widest block">
                Active Service Regions
              </span>
              <h3 className="text-2xl font-bold text-neutral-950">India, UAE, US &amp; UK</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Active deployments across India (including Delhi NCR, Mumbai, Bangalore &amp; Gorakhpur), Dubai &amp; Abu Dhabi (UAE), the United States, and the United Kingdom.
              </p>
              <div className="pt-2 text-xs text-neutral-500 font-medium">
                Contact: {siteConfig.emails.business} · {siteConfig.phone.display}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VERIFIED METRICS STRIP */}
      <section className="py-16 bg-neutral-950 text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <div className="text-4xl md:text-5xl font-black text-white">30+</div>
              <div className="text-xs text-neutral-400 font-medium uppercase tracking-wider">
                Custom Systems Deployed
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-4xl md:text-5xl font-black text-white">&lt;0.5s</div>
              <div className="text-xs text-neutral-400 font-medium uppercase tracking-wider">
                Average Edge TTFB
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-4xl md:text-5xl font-black text-white">100%</div>
              <div className="text-xs text-neutral-400 font-medium uppercase tracking-wider">
                Code &amp; IP Ownership
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-4xl md:text-5xl font-black text-white">24/7</div>
              <div className="text-xs text-neutral-400 font-medium uppercase tracking-wider">
                Local Technical Support
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-neutral-950">
            Ready to Build a Website That Actually Grows Your Business?
          </h2>
          <p className="text-neutral-600 text-base md:text-lg max-w-2xl mx-auto">
            Schedule a free 30-minute discovery session with our founder to review your requirements, architecture, and exact cost estimates.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact?type=project"
              className="w-full sm:w-auto px-8 py-4 bg-neutral-950 hover:bg-neutral-800 text-white font-bold rounded-lg shadow-sm transition"
            >
              Get Free Project Estimate
            </Link>
            <a
              href={whatsappUrl("Hello Prince, I want to discuss a project with Prism Web Studio")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white border border-neutral-300 hover:border-neutral-950 text-neutral-900 font-bold rounded-lg shadow-sm transition flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Chat Directly on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
