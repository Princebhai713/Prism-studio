'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Zap, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Gauge, 
  Globe2,
  Lock,
  Layers,
  Sparkles
} from 'lucide-react';

export default function HeroBentoShowcase() {
  return (
    <div className="w-full flex flex-col gap-4">
      {/* 1. Flagship Live Showcase Card with Browser Frame */}
      <div className="relative rounded-lg md:rounded-lg border border-neutral-200/90 bg-white p-5 md:p-6 shadow-xl shadow-neutral-900/5 overflow-hidden group hover:border-neutral-400 transition-all duration-300">
        {/* Sleek Browser Top Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-300"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-300"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-300"></span>
            <span className="ml-2 text-[11px] font-mono font-medium text-neutral-600 truncate max-w-[180px] sm:max-w-none">
              avadon.ae
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-bold text-neutral-900 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded-full">
              Live Client Site
            </span>
          </div>
        </div>

        {/* Live Client Preview Frame */}
        <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-neutral-200/80 bg-neutral-50 mb-4 group/img">
          <Image
            src="https://res.cloudinary.com/drmjnzcfv/image/upload/v1790857266/prism-portfolio-live-screenshots/avadon-uae.png"
            alt="Avadon UAE - Custom Next.js Corporate Platform"
            fill
            className="object-cover object-top transition-transform duration-700 group-hover/img:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/25 to-transparent flex flex-col justify-end p-4 sm:p-5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-300 bg-white/10 backdrop-blur-md border border-white/20 px-2.5 py-0.5 rounded-full w-fit mb-1.5">
              Featured Client Result • Dubai, UAE
            </span>
            <h3 className="text-white font-extrabold text-base sm:text-lg tracking-tight">
              Avadon UAE &amp; Global Corporate Builds
            </h3>
            <p className="text-neutral-300 text-xs hidden sm:block mt-0.5 font-normal">
              Production Next.js web platforms engineered for international clients including avadon.ae and sygnuselectrik.com.
            </p>
          </div>
        </div>

        {/* Footer Metrics Row */}
        <div className="flex items-center justify-between text-xs font-semibold text-neutral-600 pt-1">
          <span className="flex items-center gap-1.5 text-neutral-950 font-bold">
            <CheckCircle2 className="w-4 h-4 text-neutral-950" />
            <span>99+ Core Web Vitals &amp; SEO Score</span>
          </span>
          <Link 
            href="/portfolio" 
            className="inline-flex items-center gap-1 text-xs font-bold text-neutral-950 hover:underline underline-offset-4"
          >
            <span>Explore 11+ Live Case Studies</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 2. Bottom Row: 2 Complementary High-Impact Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Speed Card */}
        <div className="rounded-lg border border-neutral-200/90 bg-white p-5 shadow-sm hover:border-neutral-400 transition-all duration-300 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-900 border border-neutral-200">
              <Gauge className="w-4 h-4 text-neutral-950" />
            </span>
            <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              3x More Calls
            </span>
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-black text-neutral-950 tracking-tight">0.4s</span>
              <span className="text-xs font-bold text-neutral-500">Mobile Load Speed</span>
            </div>
            <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
              Opens instantly on 4G mobile data—no slow WordPress plugins driving away customers.
            </p>
          </div>
        </div>

        {/* Ownership & Trust Card */}
        <div className="rounded-lg border border-neutral-200/90 bg-white p-5 shadow-sm hover:border-neutral-400 transition-all duration-300 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-900 border border-neutral-200">
              <Lock className="w-4 h-4 text-neutral-950" />
            </span>
            <span className="text-[10px] font-bold text-neutral-700 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded-full">
              Zero Lock-In
            </span>
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-neutral-950 tracking-tight">100%</span>
              <span className="text-xs font-bold text-neutral-500">Code Ownership</span>
            </div>
            <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
              Full source code and domain handover upon delivery. You own your digital assets forever.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
