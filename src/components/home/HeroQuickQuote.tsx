'use client';

import React, { useState } from 'react';
import { CheckCircle2, Sparkles, AlertCircle, ArrowRight, Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function HeroQuickQuote() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Web Development');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const phoneDigits = phone.replace(/\D/g, '');

    if (!trimmedName) {
      setError('Please enter your name so we know who to ask for.');
      return;
    }

    if (phoneDigits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const contactUrl = `/contact?name=${encodeURIComponent(trimmedName)}&phone=${encodeURIComponent(phone.trim())}&service=${encodeURIComponent(service)}&type=project`;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/leads/quick', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phone: phoneDigits,
          service,
          source: 'Hero Quick Quote',
        }),
      }).catch(() => null);

      if (res && res.status === 400) {
        const data = await res.json().catch(() => null);
        setError(data?.error || 'Please check your name and 10-digit mobile number.');
        return;
      }

      setIsSubmitted(true);
      setTimeout(() => {
        router.push(contactUrl);
      }, 900);
    } catch {
      setIsSubmitted(true);
      router.push(contactUrl);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full mt-6 p-4 sm:p-5 rounded-lg bg-white border border-neutral-200/90 shadow-lg shadow-neutral-900/5 min-h-[110px] flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-neutral-900 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-neutral-950 fill-neutral-950" />
          <span>Get Instant Quotation &amp; Call in 15 Mins</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
          <Zap className="w-3 h-3 shrink-0" />
          <span>100% Free</span>
        </span>
      </div>

      {isSubmitted ? (
        <div className="py-4 text-center text-emerald-800 font-bold text-xs flex items-center justify-center gap-2 bg-emerald-50 rounded-lg border border-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Thank you! Redirecting you to complete details...</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <div className="sm:col-span-6">
              <input
                type="text"
                required
                aria-label="Your Name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Your Name"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-xs text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent min-h-[44px]"
              />
            </div>

            <div className="sm:col-span-6">
              <input
                type="tel"
                required
                aria-label="10-digit Phone Number"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (error) setError('');
                }}
                placeholder="10-digit Phone No."
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-xs text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent min-h-[44px]"
              />
            </div>

            <div className="sm:col-span-6">
              <select
                aria-label="Service Needed"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-xs font-medium text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent min-h-[44px]"
              >
                <option value="Web Development">Web Development (Next.js)</option>
                <option value="Website Redesign">Website Redesign (UI/UX)</option>
                <option value="E-Commerce Store">E-Commerce Store (UPI)</option>
                <option value="Local SEO & GMB">Local SEO &amp; Google Maps</option>
              </select>
            </div>

            <div className="sm:col-span-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 bg-neutral-950 hover:bg-neutral-800 active:scale-[0.99] disabled:opacity-60 text-white font-bold text-xs rounded-lg shadow-sm transition flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <span>{isSubmitting ? 'Submitting...' : 'Request Quotation'}</span>
                {!isSubmitting && <ArrowRight className="w-3.5 h-3.5 shrink-0" />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
