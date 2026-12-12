"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import Link from "next/link";

const DETAILED_FAQS = [
  {
    category: "Project Timeline & Process",
    items: [
      {
        q: "How long does a typical project take?",
        a: "Standard business websites and landing pages are delivered in 5–7 working days. Custom e-commerce stores with UPI / online payment integration take 10–14 days, while custom web apps and SaaS platforms take 2–4 weeks with full QA testing.",
      },
      {
        q: "What is your development process?",
        a: "Our process follows 7 key phases: Discovery, Strategic Planning, UI/UX Design, Development, Rigorous Testing, Deployment, and Post-Launch Support. We provide regular updates at every stage.",
      },
      {
        q: "Will I have a dedicated project lead?",
        a: "Yes. Every project at Prism Web Studio is assigned a dedicated engineering lead who acts as your primary point of contact and keeps milestones on schedule.",
      },
    ],
  },
  {
    category: "Technical & Design",
    items: [
      {
        q: "Do you use WordPress or templates?",
        a: "We exclusively build custom digital solutions using modern stacks like Next.js and React. We do not use bloated off-the-shelf templates because they limit your brand credibility, Core Web Vitals, and search rankings.",
      },
      {
        q: "Is my website SEO-friendly?",
        a: "Technical SEO is built into every project from day one. We optimize for Core Web Vitals, implement clean semantic HTML and Schema markup, and ensure sub-second load times out of the box.",
      },
      {
        q: "Will the design be mobile-responsive?",
        a: "Absolutely. We follow a Mobile-First engineering approach so your site looks and performs cleanly across smartphones, tablets, and desktops.",
      },
    ],
  },
  {
    category: "Pricing & Support",
    items: [
      {
        q: "How do you handle project pricing?",
        a: "We provide fixed-fee quotes based on a clear scope of work—no hidden fees or surprise plugin renewals. For ongoing growth and feature releases, we also offer flexible monthly retainers.",
      },
      {
        q: "Do you offer post-launch maintenance?",
        a: "Yes. We offer ongoing maintenance plans covering security updates, uptime and performance monitoring, and priority content or feature updates.",
      },
    ],
  },
];

export default function DetailedFAQPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-28 pb-12 bg-neutral-50/50 border-b border-neutral-200 text-neutral-900 text-center px-6">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-neutral-800 text-xs font-bold uppercase tracking-wider">
            Help Center
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight leading-tight">
            Questions? Answered.
          </h1>
          <p className="text-neutral-600 text-base sm:text-lg max-w-2xl mx-auto">
            Clear answers on delivery timelines, Next.js engineering, pricing transparency, and ongoing support.
          </p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-16 md:py-24 px-6 max-w-4xl mx-auto">
        <div className="space-y-16">
          {DETAILED_FAQS.map((cat, idx) => (
            <div key={idx} className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 border-l-4 border-neutral-950 pl-5 tracking-tight">
                {cat.category}
              </h2>
              <Accordion type="single" collapsible className="w-full space-y-3">
                {cat.items.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`${idx}-${i}`}
                    className="border border-neutral-200 rounded-lg px-6 py-1 bg-white hover:border-neutral-400 transition-colors"
                  >
                    <AccordionTrigger className="text-base sm:text-lg font-bold text-neutral-950 hover:no-underline hover:text-neutral-700 transition-colors text-left">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-neutral-600 leading-relaxed text-sm sm:text-base pt-2 pb-4">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      {/* Support CTA - High-Contrast Monochrome Dark Card */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto rounded-lg bg-[#09090B] text-white border border-neutral-800 p-8 sm:p-12 md:p-16 text-center space-y-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-300 text-xs font-bold uppercase tracking-wider">
            Direct Engineering Support
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            Still have questions?
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Speak directly with our team about your timeline, budget, or technical requirements. No pressure—just practical answers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/contact?type=general"
              className="w-full sm:w-auto px-7 py-3.5 bg-white text-neutral-950 hover:bg-neutral-100 active:scale-95 font-bold rounded-lg transition inline-flex items-center justify-center gap-2 min-h-[48px]"
            >
              <span>Contact Support</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?type=consultation"
              className="w-full sm:w-auto px-7 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 active:scale-95 font-bold rounded-lg transition inline-flex items-center justify-center min-h-[48px]"
            >
              Book a Call
            </Link>
            <a
              href="https://wa.me/918601825502?text=Hello%20Prism%20Web%20Studio,%20I%20have%20a%20question%20about%20starting%20a%20project"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 active:scale-95 font-bold rounded-lg transition inline-flex items-center justify-center gap-2 min-h-[48px]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
          <div className="pt-2">
            <a
              href="tel:+918601825502"
              className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-300 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Or call directly: +91 86018 25502</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
