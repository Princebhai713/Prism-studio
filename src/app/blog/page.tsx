import { Card, CardContent } from '@/components/ui/card';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import Image from 'next/image';
import Link from 'next/link';
import { getBlogs } from '@/features/content/actions/content';
import { format } from 'date-fns';

function formatBlogDate(dateVal?: string | Date | null): string {
  if (!dateVal) return 'Recent';
  try {
    const parsed = new Date(dateVal);
    if (Number.isNaN(parsed.getTime())) return 'Recent';
    return format(parsed, 'MMM d, yyyy');
  } catch {
    return 'Recent';
  }
}

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-28 pb-12 bg-neutral-50/50 border-b border-neutral-200 text-neutral-900 text-center px-6">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-neutral-800 text-xs font-bold uppercase tracking-wider">
            Engineering Insights &amp; Local Guides
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight leading-tight">
            Prism Knowledge Hub
          </h1>
          <p className="text-neutral-600 text-base sm:text-lg max-w-2xl mx-auto">
            Practical guides on website costs, Next.js architecture, Google Maps ranking, and digital growth for businesses in Gorakhpur and Purvanchal.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.length > 0 ? (
            blogs.map((post) => (
              <Card
                key={post.id}
                className="group overflow-hidden bg-white border-neutral-200 hover:border-neutral-950 hover:shadow-xl transition-all duration-300 rounded-lg flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden border-b border-neutral-100">
                    <Image
                      src={post.image_url || '/android-chrome-512x512.png'}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-neutral-950 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 text-xs text-neutral-500 mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={13} /> {formatBlogDate(post.published_at || post.created_at)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User size={13} /> {post.author_name || 'Prism Team'}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-neutral-950 group-hover:underline transition-colors mb-3 line-clamp-2">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </CardContent>
                </div>
                <div className="px-6 pb-6 pt-2 border-t border-neutral-100 mt-auto">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-neutral-950 font-bold text-xs flex items-center justify-between group/btn hover:underline"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-neutral-600 italic">
              No blog posts have been published yet. Check back soon!
            </div>
          )}
        </div>
      </section>

      {/* Bottom Consultation & Quote CTA Banner */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto rounded-lg bg-[#09090B] text-white border border-neutral-800 p-8 sm:p-12 md:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-300 text-xs font-bold uppercase tracking-wider">
              Free Project Consultation
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
              Need a Custom Website or SEO Roadmap for Your Business?
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
              Get a transparent fixed-fee quote and delivery timeline in 24 hours—standard websites launch in 5–7 working days.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href="/contact?type=project"
              className="px-7 py-3.5 bg-white text-neutral-950 hover:bg-neutral-100 active:scale-95 font-bold rounded-lg transition inline-flex items-center justify-center gap-2 min-h-[48px]"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/918601825502?text=Hello%20Prism%20Web%20Studio,%20I%20was%20reading%20your%20guides%20and%20would%20like%20a%20free%20consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 active:scale-95 font-bold rounded-lg transition inline-flex items-center justify-center gap-2 min-h-[48px]"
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
