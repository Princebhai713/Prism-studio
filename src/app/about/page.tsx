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

export const metadata: Metadata = {
  title: "About Us - Premier Web Engineering Agency in Gorakhpur",
  description:
    "Learn about Prism Web Studio, founded by Satyarth Maurya. Based in Gorakhpur (Civil Lines) & Kushinagar, we build sub-second Next.js websites, custom eCommerce portals, and software for local businesses.",
  alternates: {
    canonical: "https://prismwebstudio.mintx.online/about",
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Prism Web Studio",
    description:
      "Premier website development and software engineering studio founded in Gorakhpur, Uttar Pradesh.",
    mainEntity: {
      "@type": "ProfessionalService",
      name: "Prism Web Studio",
      founder: {
        "@type": "Person",
        name: "Satyarth Maurya",
        jobTitle: "Founder & Lead Systems Architect",
        url: "https://prismwebstudio.mintx.online/about",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Civil Lines / Golghar Corridor",
        addressLocality: "Gorakhpur",
        addressRegion: "Uttar Pradesh",
        postalCode: "273001",
        addressCountry: "IN",
      },
      telephone: "+918601825502",
      email: "business@mintx.online",
      url: "https://prismwebstudio.mintx.online",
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
            <span>Gorakhpur HQ (Civil Lines) &amp; Kushinagar Engineering Lab</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight leading-[1.15]">
            Engineering Modern Digital Products for <br />
            <span className="underline decoration-neutral-400 underline-offset-8">
              Gorakhpur &amp; Purvanchal
            </span>
          </h1>

          <p className="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-3xl mx-auto">
            We started Prism Web Studio with a single uncompromising mission: To give businesses in eastern Uttar Pradesh access to the exact same high-speed, custom web engineering used by top tech companies in Bangalore and Silicon Valley.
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
              href="tel:+918601825502"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-neutral-300 text-neutral-900 font-bold text-sm bg-white hover:border-neutral-950 transition"
            >
              <Phone className="w-4 h-4 text-neutral-950" />
              <span>Call: +91 86018 25502</span>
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
              Why We Rejected the "Template Agency" Culture in Eastern UP
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6 text-neutral-700 text-base leading-relaxed">
              <p>
                In 2023, while interacting with dozens of established business owners across <strong>Golghar, Medical College Road, Civil Lines, and GIDA Industrial Area</strong>, we noticed a deeply frustrating trend:
              </p>
              <blockquote className="p-6 bg-neutral-50 rounded-lg border-l-4 border-neutral-950 text-neutral-900 font-medium italic">
                "Retailers, doctors, and school directors were paying ₹25,000 to ₹50,000 to local agencies, only to receive slow, pirated WordPress themes that took 6 to 8 seconds to load on mobile phones. When customers tried to open their website on mobile, the site crashed or gave security warnings. A year later, the agency demanded ₹15,000 extra just to keep the site online."
              </blockquote>
              <p>
                Most local agencies operate as middlemen—they buy a generic \$15 template from overseas marketplaces, install 35 bloated plugins, and hand over a slow, insecure website. The moment a client asks for a custom feature—like WhatsApp order routing, patient token booking, or multi-branch inventory—the template breaks down completely.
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
                <h3 className="text-2xl font-black text-white">Satyarth Maurya</h3>
                <p className="text-xs text-neutral-400">Founder &amp; Technical Director</p>
              </div>

              <div className="space-y-3 text-xs text-neutral-300 border-t border-neutral-800 pt-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>Full Next.js 15 &amp; Distributed Systems Background</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>Gorakhpur Native with Purvanchal Market Commitment</span>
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
              <h3 className="text-xl font-bold text-neutral-950">Local Face-to-Face Support</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                No tickets that disappear into void. You have direct phone and WhatsApp access to our technical leads in Gorakhpur and Kushinagar, with in-person meeting options.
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
              Physical Presence
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-950 tracking-tight">
              Where to Find Us in Gorakhpur &amp; Purvanchal
            </h2>
            <p className="text-base text-neutral-600">
              We welcome face-to-face meetings, technical whiteboard sessions, and requirement reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-lg bg-neutral-50 border border-neutral-200 space-y-4 hover:border-neutral-950 transition-all">
              <span className="text-xs font-bold text-neutral-900 uppercase tracking-widest block">
                Primary Studio Corridor
              </span>
              <h3 className="text-2xl font-bold text-neutral-950">Gorakhpur Studio HQ</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Civil Lines / Golghar Commercial Hub, Gorakhpur, Uttar Pradesh 273001, India.
              </p>
              <div className="pt-2 text-xs text-neutral-500 font-medium">
                Ideal for: Retailers, clinics, hospitals, coaching centers, and legal firms.
              </div>
            </div>

            <div className="p-8 rounded-lg bg-neutral-50 border border-neutral-200 space-y-4 hover:border-neutral-950 transition-all">
              <span className="text-xs font-bold text-neutral-900 uppercase tracking-widest block">
                Engineering Lab
              </span>
              <h3 className="text-2xl font-bold text-neutral-950">Purvanchal Tech Lab</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Kushinagar Corridor, Uttar Pradesh, India.
              </p>
              <div className="pt-2 text-xs text-neutral-500 font-medium">
                Focus: Core Next.js engineering, AI WhatsApp bot workflows, and system architecture.
              </div>
            </div>

            <div className="p-8 rounded-lg bg-neutral-50 border border-neutral-200 space-y-4 hover:border-neutral-950 transition-all">
              <span className="text-xs font-bold text-neutral-900 uppercase tracking-widest block">
                Regional Service Reach
              </span>
              <h3 className="text-2xl font-bold text-neutral-950">Purvanchal &amp; Pan-India</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Active deployments across Gorakhpur, Deoria, Basti, Maharajganj, Kushinagar, Lucknow, and enterprise clients in Dubai, UAE.
              </p>
              <div className="pt-2 text-xs text-neutral-500 font-medium">
                Communication: Bilingual Hindi + English discovery calls and technical proposals.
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
              href="https://wa.me/918601825502?text=Hello%20Satyarth,%20I%20want%20to%20discuss%20a%20project%20with%20Prism%20Web%20Studio"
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
