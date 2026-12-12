"use client";

import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Lightbulb,
  Target,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import Image from 'next/image';
import Link from 'next/link';

const FALLBACK_DETAIL_IMAGE =
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop';

function parseTechStack(techStack: unknown): string[] {
  if (Array.isArray(techStack)) {
    return techStack.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof techStack === 'string') {
    const trimmed = techStack.trim();
    if (!trimmed) return [];
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      return trimmed.split(',').map((item) => item.trim()).filter(Boolean);
    }
  }
  return [];
}

export function ProjectDetailClient({ project }: { project: any }) {
  const techStack = parseTechStack(project.tech_stack);
  const imageUrl =
    typeof project.image_url === 'string' &&
    project.image_url.trim().length > 0 &&
    !project.image_url.includes('"')
      ? project.image_url.trim()
      : FALLBACK_DETAIL_IMAGE;

  const projectDesignQuery = encodeURIComponent(project.title || 'Custom Project');
  const projectCategoryQuery = project.category
    ? `&category=${encodeURIComponent(project.category)}`
    : '';
  const whatsappHref = `https://wa.me/918601825502?text=${encodeURIComponent(
    `Hello Prism Web Studio, I saw ${project.title || 'your case study'} in your portfolio and want to build something similar`
  )}`;

  return (
    <div className="bg-white text-neutral-950">
      {/* ==================== HERO & BREADCRUMB ==================== */}
      <section className="pt-16 pb-12 bg-neutral-50/50 border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-bold text-neutral-600 hover:text-neutral-950 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Portfolio</span>
            </Link>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-500">
              <span>Portfolio</span>
              <span>/</span>
              <span className="text-neutral-950 font-bold">{project.category}</span>
            </div>
          </div>

          <div className="text-center max-w-4xl mx-auto space-y-5">
            <span className="inline-block px-4 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-neutral-800 text-xs font-bold uppercase tracking-wider">
              {project.is_concept ? 'Architecture Concept' : 'Live Client Project'} · {project.category}
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight leading-tight">
              {project.title}
            </h1>
            {project.live_url && (
              <div className="pt-3 flex justify-center">
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm shadow-sm transition"
                >
                  <span>View Live Project</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==================== MAIN CONTENT ==================== */}
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 md:py-20 space-y-16">
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg border border-neutral-200 bg-neutral-50">
          <Image
            src={imageUrl}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1 space-y-5">
            <h2 className="text-2xl font-black text-neutral-950 tracking-tight flex items-center gap-2.5">
              <Target className="w-5 h-5 text-neutral-950" />
              <span>Project Context</span>
            </h2>
            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200">
                <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">
                  Industry
                </p>
                <p className="text-neutral-950 font-bold text-sm mt-0.5">
                  {project.category}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200">
                <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">
                  Status
                </p>
                <p className="text-neutral-950 font-bold text-sm mt-0.5">
                  {project.is_concept ? 'Concept Showcase' : 'Delivered & Live'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-2xl font-black text-neutral-950 tracking-tight">
              Architecture &amp; Overview
            </h3>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed whitespace-pre-wrap">
              {project.description}
            </p>
          </div>
        </section>

        {project.result && (
          <section className="p-8 md:p-12 rounded-lg bg-neutral-950 text-white border border-neutral-800">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
              <div className="shrink-0 w-16 h-16 bg-neutral-900 border border-neutral-800 rounded-lg flex items-center justify-center text-white">
                <Lightbulb className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Key Outcome
                </p>
                <p className="text-neutral-100 text-xl sm:text-2xl md:text-3xl font-bold leading-relaxed italic">
                  &ldquo;{project.result}&rdquo;
                </p>
              </div>
            </div>
          </section>
        )}

        {techStack.length > 0 && (
          <section className="space-y-6 pt-4 border-t border-neutral-200">
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 text-center tracking-tight">
              Engineered With
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {techStack.map((item: string, idx: number) => (
                <span
                  key={`${item}-${idx}`}
                  className="bg-neutral-50 text-neutral-900 border border-neutral-200 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ==================== BOTTOM CONVERSION CTA ==================== */}
        <section className="p-8 md:p-12 rounded-lg bg-neutral-950 text-white border border-neutral-800 text-center space-y-6">
          <div className="space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Ready to build something similar?
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              Let&apos;s tailor a fast, conversion-focused system inspired by {project.title} for your business goals.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href={`/contact?type=project&design=${projectDesignQuery}${projectCategoryQuery}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm shadow-md transition min-h-[44px]"
            >
              <span>Request Similar Build</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 font-bold text-sm transition min-h-[44px]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>

            <Link
              href="/portfolio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-transparent hover:bg-neutral-900 text-neutral-300 hover:text-white border border-neutral-800 font-bold text-sm transition min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
