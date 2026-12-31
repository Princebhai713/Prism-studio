'use client';

import React, { useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, CheckCircle2, MapPin } from 'lucide-react';

interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  company: string;
  location: string;
  avatarBg: string;
  initials: string;
  rating: number;
  highlightMetric: string;
  quote: string;
  projectType: string;
}

const testimonialsData: TestimonialItem[] = [
  {
    id: 1,
    name: "Dr. Vikram Singhania",
    role: "Managing Director",
    company: "Apex Healthcare & Diagnostics",
    location: "Golghar, Gorakhpur, UP",
    avatarBg: "from-neutral-950 to-neutral-700",
    initials: "VS",
    rating: 5,
    highlightMetric: "2.4x Patient Appointments • GMB #1",
    quote: "Gorakhpur me itni high-standard web development agency milna mushkil tha. Prism ne hamare clinic ke liye online appointment booking aur Google Maps ranking optimize kiya. Phone calls daily double ho gaye hain.",
    projectType: "Healthcare Portal & Local SEO"
  },
  {
    id: 2,
    name: "Amitav Verma",
    role: "Director of Operations",
    company: "Sygnus Electrik",
    location: "Commercial Hub, India",
    avatarBg: "from-neutral-900 to-neutral-600",
    initials: "AV",
    rating: 5,
    highlightMetric: "+200% Dealership Leads • 0.5s Load",
    quote: "Prism ne hamara clean energy portal Next.js me develop kiya. Page load sub-second hai aur commercial dealership inquiry funnel automated hai. Great technical team in eastern UP.",
    projectType: "Clean Energy Web Platform"
  },
  {
    id: 3,
    name: "Pooja Maurya",
    role: "Founder & Head of Retail",
    company: "Umid Commerce",
    location: "Gorakhpur / Purvanchal, UP",
    avatarBg: "from-zinc-950 to-zinc-700",
    initials: "PM",
    rating: 5,
    highlightMetric: "+300% Online Orders • UPI Checkout",
    quote: "Pehle hamari WordPress shop bohot slow thi. Prism ne sub-second checkout aur automated WhatsApp order dispatch integrate kiya. Orders 3 guna badh gaye aur cart abandonment band ho gaya.",
    projectType: "E-Commerce Architecture"
  },
  {
    id: 4,
    name: "Tariq Mansoor",
    role: "Business Director",
    company: "Avadon UAE Corporate",
    location: "Dubai, UAE & India",
    avatarBg: "from-stone-900 to-stone-700",
    initials: "TM",
    rating: 5,
    highlightMetric: "100% Brand Trust • Ultra Fast",
    quote: "Prism Web Studio delivered an editorial luxury corporate platform strictly meeting Middle Eastern standards. Fast, responsive, and completely reliable engineering.",
    projectType: "Corporate Luxury Presence"
  }
];

export default function TestimonialsSlider() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const clamped = (index + testimonialsData.length) % testimonialsData.length;
    const card = container.children[clamped] as HTMLElement | undefined;
    if (card) {
      container.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
      setActiveIndex(clamped);
    }
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container || !container.children.length) return;
    const scrollLeft = container.scrollLeft;
    let closest = 0;
    let minDiff = Infinity;
    for (let i = 0; i < container.children.length; i++) {
      const child = container.children[i] as HTMLElement;
      const diff = Math.abs(child.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = i;
      }
    }
    setActiveIndex(closest);
  };

  return (
    <div className="w-full">
      {/* Single DOM list: scroll-snap carousel on mobile/tablet, 2x2 / 4-col grid on desktop */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="relative flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-2 xl:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0"
      >
        {testimonialsData.map((item) => (
          <article
            key={item.id}
            className="snap-center shrink-0 w-[88%] sm:w-[70%] md:w-[48%] lg:w-auto lg:shrink p-6 sm:p-7 rounded-lg border border-neutral-200 bg-white shadow-sm hover:shadow-xl hover:border-neutral-950 lg:hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group min-h-[380px]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[10px] font-bold text-neutral-900 bg-neutral-100 border border-neutral-200 px-2.5 py-1 rounded-full uppercase tracking-wider truncate">
                  {item.projectType}
                </span>
                <div className="flex items-center gap-0.5 text-amber-500 shrink-0" aria-label={`${item.rating} out of 5 stars`}>
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>

              <p className="text-neutral-700 text-sm leading-relaxed mb-6 italic">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="p-3 bg-neutral-50 rounded-lg border border-neutral-200 mb-6">
                <span className="text-[10px] font-bold uppercase text-neutral-600 tracking-wider block">
                  Verified Outcome
                </span>
                <span className="text-xs font-black text-neutral-950">
                  {item.highlightMetric}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
              <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${item.avatarBg} text-white font-extrabold flex items-center justify-center text-sm shadow-md shrink-0 group-hover:scale-105 transition-transform`}>
                {item.initials}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-neutral-950 truncate">{item.name}</h3>
                  <CheckCircle2 className="w-3.5 h-3.5 text-neutral-950 shrink-0" />
                </div>
                <p className="text-xs text-neutral-600 truncate">{item.role} • {item.company}</p>
                <p className="text-[11px] text-neutral-500 flex items-center gap-1 mt-0.5 truncate">
                  <MapPin className="w-3 h-3 text-neutral-400 shrink-0" />
                  <span className="truncate">{item.location}</span>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile/Tablet scroll controls (hidden on desktop grid) */}
      <div className="flex lg:hidden items-center justify-between pt-5 mt-3 border-t border-neutral-200/80">
        <div className="flex items-center">
          {testimonialsData.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToIndex(idx)}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
              aria-label={`View review from ${item.name}`}
            >
              <span
                className={`h-2 rounded-full transition-all ${
                  activeIndex === idx ? 'w-6 bg-neutral-950' : 'w-2 bg-neutral-300'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            className="w-11 h-11 rounded-lg bg-neutral-200/70 hover:bg-neutral-300 text-neutral-900 flex items-center justify-center active:scale-95 transition"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            className="w-11 h-11 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white flex items-center justify-center shadow-sm active:scale-95 transition"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
