"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star, CheckCircle2, ArrowRight, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import Link from "next/link";

const ALL_TESTIMONIALS = [
  {
    name: "Dr. Vikram Singhania",
    initials: "VS",
    role: "Managing Director",
    company: "Apex Healthcare & Diagnostics",
    location: "Golghar, Gorakhpur, UP",
    quote:
      "Finding an engineering-grade web studio in Gorakhpur was tough until we worked with Prism. They built our online appointment booking portal and optimized our Google Maps presence—our daily patient inquiries have more than doubled.",
    rating: 5,
    metric: "2.4x Patient Appointments • GMB #1",
    project: "Healthcare Portal & Local SEO",
  },
  {
    name: "Amitav Verma",
    initials: "AV",
    role: "Director of Operations",
    company: "Sygnus Electrik",
    location: "Commercial Hub, India",
    quote:
      "Prism engineered our clean energy platform on Next.js with sub-second page transitions and an automated commercial dealership inquiry funnel. It completely elevated how enterprise partners perceive our brand.",
    rating: 5,
    metric: "+200% Dealership Leads • 0.5s Load",
    project: "Clean Energy Web Platform",
  },
  {
    name: "Pooja Maurya",
    initials: "PM",
    role: "Founder & Head of Retail",
    company: "Umid Commerce",
    location: "Gorakhpur / Purvanchal, UP",
    quote:
      "Our previous WordPress store was sluggish and lost mobile shoppers at checkout. Prism rebuilt our storefront with instant catalog browsing, UPI checkout, and automated WhatsApp order alerts—online orders tripled.",
    rating: 5,
    metric: "+300% Online Orders • UPI Checkout",
    project: "E-Commerce Architecture",
  },
  {
    name: "Tariq Mansoor",
    initials: "TM",
    role: "Business Director",
    company: "Avadon UAE",
    location: "Dubai, UAE",
    quote:
      "Prism Web Studio delivered a clean corporate presence tailored strictly to Middle Eastern luxury and executive standards. Fast, mobile-ready, and backed by dependable engineering communication.",
    rating: 5,
    metric: "Dubai Corporate Standard • Sub-second Edge",
    project: "Corporate & Luxury Presence",
  },
  {
    name: "Medical Administration",
    initials: "JH",
    role: "Patient Care Desk",
    company: "Janayush Health Services",
    location: "Uttar Pradesh, India",
    quote:
      "Patients needed a straightforward way to explore medical services and book consultations from their phones. Prism delivered a clean, trustworthy healthcare experience that simplified inquiry handling from day one.",
    rating: 5,
    metric: "Seamless Patient Bookings",
    project: "Healthcare Service Platform",
  },
  {
    name: "Academic Administration",
    initials: "AI",
    role: "Admissions & Outreach",
    company: "Apex Institute Gorakhpur",
    location: "Gorakhpur, UP",
    quote:
      "Prospective students and parents compare institutes online before ever visiting campus. Our new site presents courses clearly, loads rapidly on mobile networks, and gives applicants an immediate path to inquire.",
    rating: 5,
    metric: "Higher Admissions Inquiries",
    project: "Education & Admissions Portal",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-28 pb-12 bg-neutral-50/50 border-b border-neutral-200 text-neutral-900 text-center px-6">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-neutral-800 text-xs font-bold uppercase tracking-wider">
            Verified Client Outcomes
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight leading-tight">
            Trusted Across India &amp; UAE
          </h1>
          <p className="text-neutral-600 text-base sm:text-lg max-w-2xl mx-auto">
            See how healthcare clinics, retail brands, institutes, and corporate teams grow measurable leads with Prism Web Studio.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {ALL_TESTIMONIALS.map((t, idx) => (
            <Card
              key={idx}
              className="bg-white border border-neutral-200 hover:border-neutral-950 hover:shadow-xl transition-all duration-300 rounded-lg flex flex-col h-full group"
            >
              <CardContent className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex justify-between items-center gap-2">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-800 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide whitespace-nowrap">
                      {t.project}
                    </span>
                    <div className="flex gap-0.5 shrink-0">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <Quote className="text-neutral-200 w-8 h-8 mb-2" />
                    <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-5 border-t border-neutral-100">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-950 text-white text-[11px] font-bold">
                    <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                    <span>{t.metric}</span>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-lg bg-neutral-950 text-white flex items-center justify-center font-black text-sm shrink-0">
                      {t.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-neutral-950 text-sm sm:text-base truncate">
                        {t.name}
                      </p>
                      <p className="text-xs text-neutral-600 font-medium truncate">
                        {t.role} • {t.company}
                      </p>
                      <p className="text-[11px] text-neutral-500 flex items-center gap-1 mt-0.5">
                        <MapPin size={11} className="shrink-0" />
                        <span className="truncate">{t.location}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Bottom Conversion CTA */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto rounded-lg bg-[#09090B] text-white border border-neutral-800 p-8 sm:p-12 md:p-16 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            Ready to Be Our Next Case Study?
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Launch a fast, conversion-focused website in 5–7 working days—engineered with Next.js, local SEO, and automated WhatsApp lead capture.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact?type=project"
              className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-950 hover:bg-neutral-100 active:scale-95 font-bold rounded-lg transition inline-flex items-center justify-center gap-2 min-h-[48px]"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/918601825502?text=Hello%20Prism%20Web%20Studio,%20I%20saw%20your%20client%20testimonials%20and%20want%20to%20discuss%20a%20project"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 active:scale-95 font-bold rounded-lg transition inline-flex items-center justify-center gap-2 min-h-[48px]"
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
