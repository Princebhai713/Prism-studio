import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
  Bot,
  MessageSquare,
  Workflow,
  Calculator,
  TrendingUp,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "AI Automation Agency | WhatsApp Cloud API, LLM Bots & CRM Workflows",
  description:
    "AI automation agency for SaaS, D2C, clinics & service businesses in India and globally. WhatsApp Cloud API lead systems, Claude/GPT-4o support agents, CRM workflows & instant quote calculators.",
  alternates: {
    canonical: `${siteConfig.url}/ai-automation-agency`,
  },
  keywords: [
    "AI Automation Agency",
    "AI Automation Agency India",
    "WhatsApp Cloud API Automation",
    "Custom LLM Support Chatbot",
    "Claude GPT-4o RAG Agent Development",
    "CRM Workflow Automation Agency",
    "Business Process Automation Services",
  ],
  openGraph: {
    title: "AI Automation Agency | Prism Web Studio",
    description:
      "Deploy 24/7 WhatsApp lead qualification, Claude/GPT-4o support bots, CRM workflow automation, and instant quote calculators.",
    url: `${siteConfig.url}/ai-automation-agency`,
    siteName: siteConfig.name,
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Automation Agency Services",
  serviceType: "WhatsApp Cloud API, LLM Support Agents & CRM Workflow Automation",
  provider: {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.emails.business,
    telephone: siteConfig.phone.e164,
  },
  areaServed: [
    "India",
    "United Arab Emirates",
    "United States",
    "United Kingdom",
    "European Union",
  ],
  description:
    "Production AI automation systems including official WhatsApp Cloud API lead qualification, RAG-grounded Claude and GPT-4o customer support agents, CRM integrations, and instant quote engines.",
};

const faqs = [
  {
    q: "Do you use the official Meta WhatsApp Cloud API?",
    a: "Yes. We integrate directly with the official Meta WhatsApp Cloud API (or approved BSPs) with verified webhook signatures, template management, opt-in compliance, and zero risk of unofficial ban-prone automation.",
  },
  {
    q: "How do you stop LLM support bots from hallucinating prices or policies?",
    a: "Every agent is grounded with Retrieval-Augmented Generation (RAG) over your approved SOPs, pricing tables, and FAQs, paired with strict tool-calling guardrails and automatic human handoff whenever confidence is low or a buyer asks for custom negotiation.",
  },
  {
    q: "Which CRMs and business tools can you connect?",
    a: "We wire automations directly into HubSpot, Zoho CRM, Salesforce, Airtable, Google Sheets, PostgreSQL, Supabase, Stripe, Razorpay, Slack, and custom REST/webhook endpoints.",
  },
  {
    q: "How fast can we launch our first automation workflow?",
    a: "A focused WhatsApp lead-qualification flow or instant quote calculator typically ships in 1–2 weeks. Multi-channel RAG agents with CRM sync and analytics dashboards typically ship in 3–5 weeks.",
  },
  {
    q: "Is our customer and company data kept private?",
    a: "Yes. We use enterprise zero-training API tiers (OpenAI / Anthropic APIs), encrypted secrets, row-level isolation when storing chat logs, and mutual NDAs upon request.",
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

export default function AiAutomationAgencyPage() {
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
            <Bot className="w-3.5 h-3.5" />
            WhatsApp Cloud API • Claude &amp; GPT-4o • CRM Ops
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 leading-[1.08]">
            AI Automation That{" "}
            <span className="underline decoration-neutral-400 underline-offset-8">
              Captures Leads &amp; Cuts Ops
            </span>
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto">
            Built for SaaS teams, D2C brands, clinics, and B2B service businesses across India &amp; globally. Turn slow manual follow-ups into 24/7 WhatsApp qualification, grounded LLM support, and automated CRM pipelines.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact?type=project&service=AI+Automation"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-neutral-950 text-white font-bold text-sm hover:bg-neutral-800 transition shadow-sm"
            >
              Scope Your Automation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappUrl(
                "Hi Prism Web Studio, I want to automate our WhatsApp leads / support / CRM workflows. Let's discuss."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg border border-neutral-300 bg-white text-neutral-950 font-bold text-sm hover:border-neutral-950 transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              See a Live Demo on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 4 CORE AUTOMATION SYSTEMS ==================== */}
      <section className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Automation Systems
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950">
              Four High-ROI Workflows We Deploy End-to-End
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: MessageSquare,
                title: "WhatsApp Cloud API Lead Systems",
                desc: "Capture inquiries from ads, websites, and QR codes instantly. Qualify budget, location, and intent through conversational flows and push hot leads straight to sales or booking calendars.",
                bullets: [
                  "Official Meta Cloud API webhooks",
                  "Automated follow-up & appointment reminders",
                  "Instant human agent escalation inside CRM",
                ],
              },
              {
                icon: Bot,
                title: "LLM Support Bots (Claude / GPT-4o)",
                desc: "Domain-grounded RAG assistants trained on your product docs, pricing sheets, and policies—resolving repetitive customer questions across web chat, WhatsApp, and email.",
                bullets: [
                  "Strict source grounding & hallucination guards",
                  "Multilingual support (English, Hindi, Arabic)",
                  "Full conversation logs & deflection analytics",
                ],
              },
              {
                icon: Workflow,
                title: "CRM & Back-Office Workflow Automation",
                desc: "Eliminate manual copy-pasting between forms, CRMs, invoicing, and Slack. Trigger onboarding tasks, payment links, and status notifications automatically from real events.",
                bullets: [
                  "HubSpot, Zoho, Airtable, Postgres & Slack",
                  "Stripe & Razorpay invoice / receipt triggers",
                  "Retry queues, error alerts & audit logs",
                ],
              },
              {
                icon: Calculator,
                title: "Instant Quote Calculators & Proposals",
                desc: "Interactive web calculators that estimate pricing in real time, capture high-intent contact details, generate branded PDF/email summaries, and sync deal values to your pipeline.",
                bullets: [
                  "Dynamic multi-currency logic (INR / AED / USD)",
                  "Automated email & WhatsApp quote delivery",
                  "Higher lead-to-close conversion velocity",
                ],
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-7 rounded-lg border border-neutral-200 bg-neutral-50/50 space-y-4"
              >
                <div className="w-10 h-10 rounded-lg bg-neutral-950 text-white flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-extrabold text-neutral-950">{item.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                <ul className="space-y-2 pt-2 border-t border-neutral-200">
                  {item.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-xs font-medium text-neutral-800"
                    >
                      <Check className="w-3.5 h-3.5 text-neutral-950 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== ROI BREAKDOWN ==================== */}
      <section className="py-20 bg-neutral-50/60 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" /> Typical ROI Breakdown
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-950">
              Before vs. After Automation
            </h2>
            <p className="text-sm text-neutral-600">
              Representative operational impact for clinics, D2C brands, and B2B service teams handling 300–5,000+ monthly inquiries.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-white rounded-lg overflow-hidden border border-neutral-200">
              <thead>
                <tr className="bg-neutral-950 text-white text-xs uppercase tracking-wider">
                  <th className="py-4 px-5 font-bold">Workflow Metric</th>
                  <th className="py-4 px-5 font-bold">Manual Process</th>
                  <th className="py-4 px-5 font-bold">With Prism AI Automation</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-neutral-200">
                <tr>
                  <td className="py-4 px-5 font-bold text-neutral-950">First Response Time</td>
                  <td className="py-4 px-5 text-neutral-600">2 – 6 hours (business hours only)</td>
                  <td className="py-4 px-5 font-semibold text-neutral-950">Under 5 seconds, 24/7</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-bold text-neutral-950">Routine Support Load</td>
                  <td className="py-4 px-5 text-neutral-600">100% handled by human staff</td>
                  <td className="py-4 px-5 font-semibold text-neutral-950">60–75% deflected autonomously</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-bold text-neutral-950">CRM Data Entry</td>
                  <td className="py-4 px-5 text-neutral-600">Delayed, incomplete spreadsheets</td>
                  <td className="py-4 px-5 font-semibold text-neutral-950">Real-time sync with lead scoring</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-bold text-neutral-950">Quote Turnaround</td>
                  <td className="py-4 px-5 text-neutral-600">1 – 2 business days via email</td>
                  <td className="py-4 px-5 font-semibold text-neutral-950">Instant interactive estimate</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== WHO THIS IS FOR ==================== */}
      <section className="py-16 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950">
            Industries We Automate
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "SaaS & Tech Startups",
                detail: "In-app RAG copilots, onboarding triggers, support triage & billing sync.",
              },
              {
                title: "Clinics & Healthcare",
                detail: "24/7 WhatsApp appointment booking, reminders, FAQs & patient routing.",
              },
              {
                title: "D2C & E-Commerce",
                detail: "Order status bots, abandoned cart WhatsApp recovery & returns automation.",
              },
              {
                title: "B2B Services & Agencies",
                detail: "Instant quote calculators, lead qualification & automated CRM pipelines.",
              },
            ].map((ind) => (
              <div
                key={ind.title}
                className="p-5 rounded-lg border border-neutral-200 bg-neutral-50/50 space-y-1.5"
              >
                <p className="text-sm font-extrabold text-neutral-950">{ind.title}</p>
                <p className="text-xs text-neutral-600 leading-relaxed">{ind.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== STARTING INVESTMENT ==================== */}
      <section className="py-20 bg-neutral-50/60 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold text-neutral-950">
              Automation Build Tiers
            </h2>
            <p className="text-sm text-neutral-600">
              Fixed-scope builds with clean code ownership—no predatory per-message markups.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Single Workflow Sprint",
                price: "₹34,999+ / $1,500+",
                desc: "WhatsApp Cloud API lead flow or interactive quote calculator integrated directly into your CRM or email.",
                href: "/contact?type=project&service=AI+Automation&plan=Single+Workflow+Sprint",
              },
              {
                name: "AI Support & RAG Agent",
                price: "₹65,000+ / $3,500+",
                desc: "Custom Claude / GPT-4o assistant grounded on your docs with web + WhatsApp channels and human handoff.",
                featured: true,
                href: "/contact?type=project&service=AI+Automation&plan=AI+Support+%26+RAG+Agent",
              },
              {
                name: "Full Ops Automation Suite",
                price: "₹1,25,000+ / $7,500+",
                desc: "Multi-workflow orchestration across sales, support, invoicing, internal dashboards, and custom API integrations.",
                href: "/contact?type=project&service=AI+Automation&plan=Full+Ops+Automation+Suite",
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`p-7 rounded-lg flex flex-col justify-between space-y-6 ${
                  tier.featured
                    ? "bg-neutral-950 text-white border-2 border-neutral-800 shadow-xl"
                    : "bg-white text-neutral-950 border border-neutral-200 shadow-sm"
                }`}
              >
                <div className="space-y-2">
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${
                      tier.featured ? "text-neutral-300" : "text-neutral-500"
                    }`}
                  >
                    {tier.name}
                  </p>
                  <p className="text-2xl font-black">{tier.price}</p>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      tier.featured ? "text-neutral-300" : "text-neutral-600"
                    }`}
                  >
                    {tier.desc}
                  </p>
                </div>
                <Link
                  href={tier.href}
                  className={`w-full py-3 rounded-lg text-center text-xs font-bold transition ${
                    tier.featured
                      ? "bg-white text-neutral-950 hover:bg-neutral-200"
                      : "border border-neutral-300 text-neutral-950 hover:border-neutral-950 hover:bg-neutral-50"
                  }`}
                >
                  Request Automation Blueprint
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FAQs ==================== */}
      <section className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-8">
          <h2 className="text-3xl font-extrabold text-center text-neutral-950">
            AI Automation FAQs
          </h2>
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
            <Link
              href="/nextjs-development-agency"
              className="hover:text-neutral-950 hover:underline"
            >
              Next.js Development Agency →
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
            Identify Your Highest-ROI Automation First
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Tell us where leads drop off or where your team loses hours each week. We&apos;ll map a concrete automation architecture and payback estimate on a free call.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact?type=consultation&service=AI+Automation"
              className="px-8 py-4 rounded-lg bg-white text-neutral-950 font-bold text-sm hover:bg-neutral-200 transition"
            >
              Book Free Automation Audit
            </Link>
            <a
              href={whatsappUrl(
                "Hi Prism Web Studio, I'd like a free AI automation audit for my business."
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
