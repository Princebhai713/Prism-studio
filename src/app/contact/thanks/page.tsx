import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { GoogleAdsConversion } from "@/components/analytics/GoogleAdsConversion";

export const metadata: Metadata = {
  title: "Thank You",
  description: "We've received your request and our team will get back to you within 24 hours.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ContactThanksPage() {
  return (
    <div className="w-full bg-neutral-50 min-h-[70vh] flex items-center justify-center py-24 md:py-32">
      <GoogleAdsConversion />
      <div className="max-w-2xl mx-auto px-6 lg:px-8 w-full">
        <div className="bg-white rounded-lg border border-neutral-200 p-8 sm:p-12 text-center shadow-xl space-y-6">
          {/* Animated / Crisp Checkmark */}
          <div className="w-20 h-20 rounded-full bg-neutral-950 text-white flex items-center justify-center mx-auto text-3xl font-black shadow-md">
            ✓
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-neutral-950 tracking-tight">
            Thank You!
          </h1>

          <p className="text-base text-neutral-600 leading-relaxed max-w-lg mx-auto">
            We’ve received your request and our team is already reviewing it. We usually get back to you within 24 hours.
          </p>

          <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 text-xs text-neutral-600 font-medium">
            Note: We may reach out to you via email, phone, or WhatsApp for a quick discovery call.
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-neutral-950 text-white text-xs font-bold shadow hover:bg-neutral-800 transition"
            >
              Back to Home
            </Link>
            <Link
              href="/portfolio"
              className="w-full sm:w-auto px-6 py-3 rounded-lg border border-neutral-300 text-neutral-800 text-xs font-bold hover:border-neutral-950 transition"
            >
              ← View More Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
