import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { getProjects } from '@/features/content/actions/content';

const FALLBACK_PROJECT_IMAGE =
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop';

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

export default async function PortfolioPage() {
  const projects = await getProjects();
  const conceptCount = projects.filter((p: any) => Boolean(p.is_concept)).length;
  const liveCount = projects.length - conceptCount;
  const summaryLabel =
    conceptCount > 0 && liveCount > 0
      ? `${conceptCount} Architecture Concept${conceptCount === 1 ? '' : 's'} & ${liveCount} Live Client Platform${liveCount === 1 ? '' : 's'}`
      : `${projects.length} Featured Build${projects.length === 1 ? '' : 's'}`;

  return (
    <div className="space-y-0 min-h-[70vh] bg-white text-neutral-950">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="pt-24 pb-14 bg-neutral-50/50 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-neutral-800 text-xs font-bold uppercase tracking-wider">
            Our Portfolio & Work
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight leading-tight">
            Client Projects & Bespoke Designs
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto">
            Explore our featured digital builds, custom Next.js web applications, e-commerce platforms, and architectural design showcases.
          </p>
        </div>
      </section>

      {/* ==================== PROJECTS GRID ==================== */}
      <section className="py-16 md:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pb-8 border-b border-neutral-200 mb-12">
            <h2 className="text-xl font-bold text-neutral-950">
              Featured Case Studies & Concepts ({projects.length})
            </h2>
            <span className="text-xs text-neutral-500 font-medium">
              {summaryLabel}
            </span>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p: any) => {
              const techStack = parseTechStack(p.tech_stack);
              const imageUrl =
                typeof p.image_url === 'string' && p.image_url.trim().length > 0
                  ? p.image_url.trim()
                  : FALLBACK_PROJECT_IMAGE;

              return (
                <div 
                  key={p.id || p.slug}
                  className="group rounded-lg border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-xl hover:border-neutral-950 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Project Image Frame */}
                    <div className="relative rounded-lg overflow-hidden border border-neutral-200 bg-neutral-50 aspect-[16/10] mb-6 group/img">
                      <Image
                        src={imageUrl}
                        alt={p.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover/img:scale-105"
                      />
                      
                      <div className="absolute top-3 left-3 z-10 flex gap-2">
                        {p.is_concept ? (
                          <span className="text-[10px] font-bold text-neutral-900 bg-neutral-100/95 backdrop-blur-sm border border-neutral-300 px-2.5 py-1 rounded-full">
                            Top Concept Design
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-neutral-900 bg-white/95 backdrop-blur-sm border border-neutral-300 px-2.5 py-1 rounded-full">
                            Live Project
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-bold text-neutral-900 bg-neutral-100 border border-neutral-200 px-2.5 py-0.5 rounded-md uppercase">
                        {p.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-neutral-950 mb-2 group-hover:underline transition line-clamp-2 leading-snug">
                      <Link href={`/portfolio/${p.slug}`}>{p.title}</Link>
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4 font-normal line-clamp-3">
                      {p.description}
                    </p>

                    {p.result && (
                      <div className="p-3 bg-neutral-50 rounded-lg border border-neutral-200 mb-4">
                        <p className="text-[10px] uppercase font-bold text-neutral-500 mb-0.5">Key Result / Feature</p>
                        <p className="text-xs font-black text-neutral-950 line-clamp-1">{p.result}</p>
                      </div>
                    )}
                  </div>

                  <div>
                    {techStack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {techStack.slice(0, 4).map((tech: string) => (
                          <span 
                            key={tech}
                            className="text-[10px] font-bold bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Link
                        href={`/portfolio/${p.slug}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-lg bg-neutral-100 group-hover:bg-neutral-950 group-hover:text-white text-neutral-900 font-bold text-xs transition-colors min-h-[44px]"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      {p.live_url && (
                        <a
                          href={p.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live preview of ${p.title}`}
                          className="px-3.5 py-3 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-xs flex items-center justify-center transition shrink-0 min-h-[44px] min-w-[44px]"
                          title="Open Live Preview"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ==================== CTA BANNER ==================== */}
      <section className="py-20 bg-[#09090B] text-white border-t border-neutral-800">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">Have a Specific Project in Mind?</h2>
          <p className="text-base text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Let's discuss how our engineering framework can be customized for your exact industry requirements and growth targets.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact?type=project"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-white text-neutral-950 font-bold text-sm shadow-xl hover:bg-neutral-100 transition min-h-[48px]"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/918601825502?text=Hello%20Prism%20Web%20Studio,%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20a%20project"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-neutral-900 text-white border border-neutral-700 font-bold text-sm hover:bg-neutral-800 transition min-h-[48px]"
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

export const revalidate = 3600;
