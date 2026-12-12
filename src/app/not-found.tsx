import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-20 bg-white text-neutral-950">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-lg bg-neutral-100 border border-neutral-200 text-neutral-950 font-black text-3xl shadow-sm">
          404
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-neutral-950 tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm text-neutral-600 leading-relaxed">
            The page you are looking for does not exist or has been moved to a new architecture.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-sm shadow-sm transition active:scale-95 min-h-[48px]"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-950 font-semibold text-sm border border-neutral-200 transition active:scale-95 min-h-[48px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
