'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, ChevronDown } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

const footerSections = [
  {
    id: 'agency',
    title: 'Agency',
    links: [
      { name: 'About Prism', href: '/about' },
      { name: 'Our Portfolio', href: '/portfolio' },
      { name: 'Client Testimonials', href: '/testimonials' },
      { name: 'Insights Blog', href: '/blog' },
    ],
  },
  {
    id: 'solutions',
    title: 'Solutions',
    links: [
      { name: 'All Services', href: '/services' },
      { name: 'Next.js Development', href: '/nextjs-development-agency' },
      { name: 'AI Automation', href: '/ai-automation-agency' },
      { name: 'Dubai & UAE Web Dev', href: '/web-development-company-dubai-uae' },
    ],
  },
  {
    id: 'connect',
    title: 'Connect',
    links: [
      { name: 'Start a Project', href: '/contact?type=project' },
      { name: 'Free Consultation', href: '/contact?type=consultation' },
      { name: 'Book a Discovery Call', href: '/contact?type=call' },
      { name: 'Help Center (FAQ)', href: '/faqs' },
    ],
  },
  {
    id: 'legal',
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Protocol', href: '/privacy#cookies' },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [openSection, setOpenSection] = useState<string | null>('solutions');
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const updateMatch = () => setIsDesktop(mediaQuery.matches);
    updateMatch();
    mediaQuery.addEventListener('change', updateMatch);
    return () => mediaQuery.removeEventListener('change', updateMatch);
  }, []);

  const toggleSection = (section: string) => {
    if (isDesktop) return;
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="bg-[#09090B] text-white pt-16 md:pt-20 pb-24 md:pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Single Semantic Brand + Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-10 md:pb-14 border-b border-neutral-800">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4 pb-6 md:pb-0 border-b border-neutral-800 md:border-b-0">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-lg bg-white border border-neutral-700 flex items-center justify-center p-1 shadow-sm overflow-hidden">
                <Image
                  src="/1000044693-removebg-preview.png"
                  alt={`${siteConfig.name} Logo`}
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <span className="font-black text-xl tracking-tight text-white">{siteConfig.name}</span>
            </Link>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              {siteConfig.tagline} — engineering high-performance web applications and AI systems for ambitious businesses across India, UAE, US &amp; UK.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/70 px-3 py-1 rounded-full border border-emerald-800/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Available for New Projects
              </span>
            </div>
          </div>

          {/* 4 Navigation Columns: Accordion on mobile, Grid on desktop — zero duplicate DOM */}
          <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-4 gap-0 md:gap-8 divide-y divide-neutral-800 md:divide-y-0">
            {footerSections.map((sec) => {
              const isOpen = openSection === sec.id;
              return (
                <div key={sec.id} className="md:space-y-3">
                  <h3>
                    <button
                      type="button"
                      disabled={isDesktop}
                      tabIndex={isDesktop ? -1 : undefined}
                      onClick={() => toggleSection(sec.id)}
                      className="w-full py-3.5 md:py-0 flex items-center justify-between text-left text-xs font-bold text-white uppercase tracking-wider min-h-[48px] md:min-h-0 md:pointer-events-none"
                      aria-expanded={isDesktop ? undefined : isOpen}
                    >
                      <span>{sec.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-400 transition-transform duration-200 md:hidden ${
                          isOpen ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  <ul
                    className={`${
                      isOpen ? 'block pb-3' : 'hidden'
                    } md:block md:pb-0 space-y-1 md:space-y-2 text-xs text-neutral-400 pl-1 md:pl-0`}
                  >
                    {sec.links.map((link) => (
                      <li key={`${sec.id}-${link.href}-${link.name}`}>
                        <Link
                          href={link.href}
                          className="flex md:inline-flex items-center min-h-[44px] md:min-h-0 py-2 md:py-1.5 font-medium md:font-normal hover:text-white transition"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Strip */}
        <div className="my-8 md:my-10 p-5 sm:p-8 rounded-lg bg-neutral-900 border border-neutral-800 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-neutral-300">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center text-white shadow-sm shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-neutral-400 font-semibold text-[11px] uppercase tracking-wider">Official Email</p>
              <a
                href={`mailto:${siteConfig.emails.business}`}
                className="font-bold text-white hover:text-neutral-300 transition text-sm min-h-[44px] inline-flex items-center"
              >
                {siteConfig.emails.business}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center text-white shadow-sm shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-neutral-400 font-semibold text-[11px] uppercase tracking-wider">Direct Studio Line</p>
              <a
                href={`tel:${siteConfig.phone.e164}`}
                className="font-bold text-white hover:text-neutral-300 transition text-sm min-h-[44px] inline-flex items-center"
              >
                {siteConfig.phone.display}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center text-white shadow-sm shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-neutral-400 font-semibold text-[11px] uppercase tracking-wider">Headquarters</p>
              <p className="font-bold text-white text-sm">{siteConfig.hq.formatted}</p>
            </div>
          </div>
        </div>

        {/* Separated Global & Regional Service Strips */}
        <div className="py-5 border-b border-neutral-800 space-y-3 text-xs text-neutral-400">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-y-2 gap-x-4">
            <span className="font-bold text-neutral-200">Global &amp; India Services:</span>
            <Link href="/nextjs-development-agency" className="hover:text-white transition min-h-[40px] inline-flex items-center">
              Next.js Development Agency
            </Link>
            <span className="text-neutral-700 hidden sm:inline">•</span>
            <Link href="/ai-automation-agency" className="hover:text-white transition min-h-[40px] inline-flex items-center">
              AI Automation Agency
            </Link>
            <span className="text-neutral-700 hidden sm:inline">•</span>
            <Link href="/web-development-company-dubai-uae" className="hover:text-white transition min-h-[40px] inline-flex items-center">
              Web Development Dubai &amp; UAE
            </Link>
            <span className="text-neutral-700 hidden sm:inline">•</span>
            <Link href="/services" className="hover:text-white transition min-h-[40px] inline-flex items-center">
              All Services
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-y-2 gap-x-4 pt-2 border-t border-neutral-900">
            <span className="font-bold text-neutral-200">Regional Hub (Gorakhpur):</span>
            <Link href="/web-development-company-in-gorakhpur" className="hover:text-white transition min-h-[40px] inline-flex items-center">
              Web Development Company in Gorakhpur
            </Link>
            <span className="text-neutral-700 hidden sm:inline">•</span>
            <Link href="/website-designer-in-gorakhpur" className="hover:text-white transition min-h-[40px] inline-flex items-center">
              Website Designer in Gorakhpur
            </Link>
            <span className="text-neutral-700 hidden sm:inline">•</span>
            <Link href="/seo-services-in-gorakhpur" className="hover:text-white transition min-h-[40px] inline-flex items-center">
              SEO Services in Gorakhpur
            </Link>
            <span className="text-neutral-700 hidden sm:inline">•</span>
            <Link href="/blog/gorakhpur-website-cost-guide" className="hover:text-white transition min-h-[40px] inline-flex items-center">
              Gorakhpur Website Cost Guide (2026)
            </Link>
          </div>
        </div>

        {/* Copyright & Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
          <p className="text-neutral-400 font-mono">Digital Excellence v3.1</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
