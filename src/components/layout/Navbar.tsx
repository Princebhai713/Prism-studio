'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll and handle Escape key when mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = 'unset';
      return;
    }

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200/80 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between">
          
          {/* Brand Logo with Authentic Black & White Mark */}
          <Link href="/" className="flex items-center gap-3 group shrink-0" aria-label="Prism Web Studio Home">
            <div className="relative w-10 h-10 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center overflow-hidden p-1 group-hover:border-neutral-400 group-hover:scale-105 transition duration-200">
              <Image 
                src="/1000044693-removebg-preview.png" 
                alt="Prism Web Studio Logo" 
                width={36} 
                height={36} 
                className="object-contain" 
                priority 
              />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-lg sm:text-xl tracking-tight text-neutral-950 group-hover:text-neutral-700 transition">
                Prism Web Studio
              </span>
              <span className="text-[9px] tracking-widest uppercase font-bold text-neutral-500 -mt-1 hidden sm:block">
                Digital Engineering
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => {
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

          {/* Desktop Direct Actions (Direct Phone + Start Project) */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+918601825502"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-neutral-700 bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 rounded-lg transition min-h-[44px]"
              title="Call Prism Web Studio directly"
            >
              <Phone className="w-3.5 h-3.5 text-neutral-950" />
              <span>+91 86018 25502</span>
            </a>

            <Link
              href="/contact?type=project"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 active:scale-95 rounded-lg shadow-sm transition duration-150 min-h-[44px]"
            >
              <span>Start Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Quick Action + Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="tel:+918601825502"
              className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-neutral-100 text-neutral-900 border border-neutral-200 active:scale-95 transition"
              aria-label="Call Prism Web Studio"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-neutral-100 text-neutral-800 hover:bg-neutral-200 active:scale-95 transition"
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
          {/* Backdrop Blur Overlay */}
          <div 
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Container */}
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
                    alt="Prism Web Studio" 
                    width={28} 
                    height={28} 
                    className="object-contain" 
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-base text-neutral-950">Prism Web Studio</span>
                  <span className="text-[10px] uppercase font-bold text-neutral-500 -mt-0.5">Gorakhpur HQ</span>
                </div>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-neutral-100 text-neutral-800 hover:bg-neutral-200 transition"
                aria-label="Close Navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links with High Contrast & min 48px tap targets */}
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

              {/* Local Hyperlocal Gorakhpur Hub Links */}
              <div className="pt-4 mt-3 border-t border-neutral-200">
                <div className="text-[11px] font-bold text-neutral-600 uppercase tracking-wider mb-2 px-1">
                  Gorakhpur Services
                </div>
                <div className="space-y-1">
                  <Link
                    href="/web-development-company-in-gorakhpur"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between min-h-[48px] px-3.5 py-2.5 rounded-lg text-xs font-bold text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition"
                  >
                    <span>Web Development in Gorakhpur</span>
                    <span className="text-[10px] text-neutral-700 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded font-mono">₹14,999+</span>
                  </Link>
                  <Link
                    href="/website-designer-in-gorakhpur"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between min-h-[48px] px-3.5 py-2.5 rounded-lg text-xs font-bold text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition"
                  >
                    <span>Website Designer in Gorakhpur</span>
                    <span className="text-[10px] text-neutral-700 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded font-mono">UI/UX</span>
                  </Link>
                  <Link
                    href="/seo-services-in-gorakhpur"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between min-h-[48px] px-3.5 py-2.5 rounded-lg text-xs font-bold text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition"
                  >
                    <span>SEO Services in Gorakhpur</span>
                    <span className="text-[10px] text-neutral-700 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded font-mono">GMB #1</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Mobile Drawer Bottom Actions */}
            <div className="p-4 sm:p-5 bg-neutral-50 border-t border-neutral-200 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:+918601825502"
                  className="flex items-center justify-center gap-1.5 min-h-[48px] py-2.5 px-3 rounded-lg bg-white border border-neutral-300 text-neutral-800 text-xs font-bold shadow-sm active:scale-95 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-neutral-950" />
                  <span>Call Studio</span>
                </a>
                <a
                  href="https://wa.me/918601825502?text=Hello%20Prism%20Web%20Studio,%20I%20want%20to%20discuss%20a%20project"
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
