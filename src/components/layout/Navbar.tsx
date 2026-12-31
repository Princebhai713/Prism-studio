'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, Phone, ChevronDown } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { siteConfig, whatsappUrl } from '@/lib/site-config';

const globalServiceLinks = [
  { name: 'All Services Overview', href: '/services', badge: 'Full Stack' },
  { name: 'Next.js Development Agency', href: '/nextjs-development-agency', badge: 'Global' },
  { name: 'AI Automation Agency', href: '/ai-automation-agency', badge: 'AI / LLM' },
  { name: 'Web Development Dubai & UAE', href: '/web-development-company-dubai-uae', badge: 'UAE' },
];

const regionalServiceLinks = [
  { name: 'Web Development in Gorakhpur', href: '/web-development-company-in-gorakhpur', badge: '₹14,999+' },
  { name: 'Website Designer in Gorakhpur', href: '/website-designer-in-gorakhpur', badge: 'UI/UX' },
  { name: 'SEO Services in Gorakhpur', href: '/seo-services-in-gorakhpur', badge: 'GMB #1' },
];

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services', hasDropdown: true },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastHoverOpenRef = useRef<number>(0);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Close desktop dropdown on outside click / Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = 'unset';
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const isServicesActive =
    pathname.startsWith('/services') ||
    pathname.startsWith('/nextjs-development-agency') ||
    pathname.startsWith('/ai-automation-agency') ||
    pathname.startsWith('/web-development-company-dubai-uae') ||
    pathname.startsWith('/web-development-company-in-gorakhpur') ||
    pathname.startsWith('/website-designer-in-gorakhpur') ||
    pathname.startsWith('/seo-services-in-gorakhpur');

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200/80 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between">

          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0" aria-label={`${siteConfig.name} Home`}>
            <div className="relative w-10 h-10 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center overflow-hidden p-1 group-hover:border-neutral-400 group-hover:scale-105 transition duration-200">
              <Image
                src="/1000044693-removebg-preview.png"
                alt={`${siteConfig.name} Logo`}
                width={36}
                height={36}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-lg sm:text-xl tracking-tight text-neutral-950 group-hover:text-neutral-700 transition">
                {siteConfig.name}
              </span>
              <span className="text-[9px] tracking-widest uppercase font-bold text-neutral-500 -mt-1 hidden sm:block">
                India &amp; Global
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    ref={dropdownRef}
                    className="relative group"
                    onMouseEnter={() => {
                      if (!servicesOpen) {
                        lastHoverOpenRef.current = Date.now();
                      }
                      setServicesOpen(true);
                    }}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (Date.now() - lastHoverOpenRef.current < 350) {
                          setServicesOpen(true);
                          return;
                        }
                        setServicesOpen((prev) => !prev);
                      }}
                      aria-expanded={servicesOpen}
                      aria-haspopup="menu"
                      className={`text-sm min-h-[44px] inline-flex items-center gap-1 relative transition duration-200 ${
                        isServicesActive
                          ? 'font-bold text-neutral-950'
                          : 'font-medium text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
                      {isServicesActive && (
                        <span className="absolute bottom-2 left-0 right-0 h-0.5 bg-neutral-950 rounded-full" />
                      )}
                    </button>

                    {/* Accessible Dropdown Panel (kept mounted for crawl depth = 1) */}
                    <div
                      role="menu"
                      aria-label="Services submenu"
                      className={`absolute left-0 top-full pt-2 w-[340px] transition-all duration-150 ${
                        servicesOpen
                          ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                          : 'opacity-0 -translate-y-1 pointer-events-none invisible'
                      }`}
                    >
                      <div className="bg-white border border-neutral-200 rounded-lg shadow-xl p-3 space-y-3">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 px-2.5 pb-1.5">
                            Global &amp; India Services
                          </p>
                          <div className="space-y-0.5">
                            {globalServiceLinks.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                role="menuitem"
                                onClick={() => setServicesOpen(false)}
                                className="flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-semibold text-neutral-800 hover:bg-neutral-100 hover:text-neutral-950 transition"
                              >
                                <span>{item.name}</span>
                                <span className="text-[10px] font-mono text-neutral-600 bg-neutral-100 border border-neutral-200 px-1.5 py-0.5 rounded">
                                  {item.badge}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-neutral-200 pt-2.5">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 px-2.5 pb-1.5">
                            Regional Hub (Gorakhpur)
                          </p>
                          <div className="space-y-0.5">
                            {regionalServiceLinks.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                role="menuitem"
                                onClick={() => setServicesOpen(false)}
                                className="flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-semibold text-neutral-800 hover:bg-neutral-100 hover:text-neutral-950 transition"
                              >
                                <span>{item.name}</span>
                                <span className="text-[10px] font-mono text-neutral-600 bg-neutral-100 border border-neutral-200 px-1.5 py-0.5 rounded">
                                  {item.badge}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm min-h-[44px] inline-flex items-center relative transition duration-200 ${
                    isActive
                      ? 'font-bold text-neutral-950'
                      : 'font-medium text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-2 left-0 right-0 h-0.5 bg-neutral-950 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop / Tablet Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden md:flex items-center gap-2.5 lg:gap-3">
              <a
                href={`tel:${siteConfig.phone.e164}`}
                className="inline-flex items-center gap-2 px-3 xl:px-3.5 py-2 text-xs font-bold text-neutral-700 bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 rounded-lg transition min-h-[44px]"
                title={`Call ${siteConfig.name} directly`}
                aria-label={`Call ${siteConfig.name}`}
              >
                <Phone className="w-3.5 h-3.5 text-neutral-950 shrink-0" />
                <span className="hidden xl:inline whitespace-nowrap">{siteConfig.phone.display}</span>
              </a>

              <Link
                href="/contact?type=project"
                className="inline-flex items-center justify-center gap-1.5 px-4 xl:px-5 py-2.5 text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 active:scale-95 rounded-lg shadow-sm transition duration-150 min-h-[44px] whitespace-nowrap"
              >
                <span>Start Project</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>

            {/* Mobile Call Quick Action (hidden when md+ desktop actions show) */}
            <a
              href={`tel:${siteConfig.phone.e164}`}
              className="md:hidden w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-neutral-100 text-neutral-900 border border-neutral-200 active:scale-95 transition"
              aria-label={`Call ${siteConfig.name}`}
            >
              <Phone className="w-4 h-4" />
            </a>

            {/* Drawer Menu Toggle (visible everywhere desktop nav is hidden: < 1024px) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-neutral-100 text-neutral-800 hover:bg-neutral-200 active:scale-95 transition"
              aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-neutral-950" /> : <Menu className="w-5 h-5 text-neutral-950" />}
            </button>
          </div>

        </div>
      </header>

      {/* Full-Width Mobile Slide Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            className="relative w-full max-w-sm ml-auto bg-white shadow-2xl flex flex-col justify-between overflow-y-auto max-h-[100dvh] z-10"
          >
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center overflow-hidden p-0.5">
                  <Image
                    src="/1000044693-removebg-preview.png"
                    alt={siteConfig.name}
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-base text-neutral-950">{siteConfig.name}</span>
                  <span className="text-[10px] uppercase font-bold text-neutral-500 -mt-0.5">India &amp; Global</span>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-neutral-100 text-neutral-800 hover:bg-neutral-200 transition"
                aria-label="Close Navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="p-4 sm:p-5 space-y-1.5 flex-1 overflow-y-auto">
              <div className="text-[11px] font-bold text-neutral-600 uppercase tracking-wider mb-2 px-1">
                Menu
              </div>
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between min-h-[48px] px-3.5 py-3 rounded-lg text-sm font-bold transition ${
                      isActive
                        ? 'bg-neutral-950 text-white shadow-sm'
                        : 'text-neutral-800 hover:bg-neutral-100 hover:text-neutral-950'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-neutral-400'}`} />
                  </Link>
                );
              })}

              {/* Global & India Services */}
              <div className="pt-4 mt-3 border-t border-neutral-200">
                <div className="text-[11px] font-bold text-neutral-600 uppercase tracking-wider mb-2 px-1">
                  Global &amp; India Services
                </div>
                <div className="space-y-1">
                  {globalServiceLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between min-h-[48px] px-3.5 py-2.5 rounded-lg text-xs font-bold text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition"
                    >
                      <span>{item.name}</span>
                      <span className="text-[10px] text-neutral-700 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded font-mono">
                        {item.badge}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Regional Hub (Gorakhpur) */}
              <div className="pt-4 mt-3 border-t border-neutral-200">
                <div className="text-[11px] font-bold text-neutral-600 uppercase tracking-wider mb-2 px-1">
                  Regional Hub (Gorakhpur)
                </div>
                <div className="space-y-1">
                  {regionalServiceLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between min-h-[48px] px-3.5 py-2.5 rounded-lg text-xs font-bold text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition"
                    >
                      <span>{item.name}</span>
                      <span className="text-[10px] text-neutral-700 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded font-mono">
                        {item.badge}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile Drawer Bottom Actions */}
            <div className="p-4 sm:p-5 bg-neutral-50 border-t border-neutral-200 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${siteConfig.phone.e164}`}
                  className="flex items-center justify-center gap-1.5 min-h-[48px] py-2.5 px-3 rounded-lg bg-white border border-neutral-300 text-neutral-800 text-xs font-bold shadow-sm active:scale-95 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-neutral-950" />
                  <span>Call Studio</span>
                </a>
                <a
                  href={whatsappUrl('Hello Prism Web Studio, I want to discuss a project')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 min-h-[48px] py-2.5 px-3 rounded-lg bg-neutral-950 text-white text-xs font-bold shadow-sm active:scale-95 transition"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <Link
                href="/contact?type=project"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 min-h-[48px] py-3 px-4 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-bold shadow-sm active:scale-95 transition"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
