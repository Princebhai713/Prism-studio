"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Calendar,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Clock,
  Send,
  ArrowRight,
  ArrowLeft,
  Loader2,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import Image from 'next/image';
import Link from 'next/link';
import { toggleLike, toggleBookmark, addComment, getBlogStats } from '@/features/blog/actions/blog-interactions';
import { format } from 'date-fns';
import { toast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { marked } from 'marked';

function formatSafeDate(dateVal?: string | Date | null): string {
  if (!dateVal) return 'Recent';
  try {
    const parsed = new Date(dateVal);
    if (Number.isNaN(parsed.getTime())) return 'Recent';
    return format(parsed, 'MMM d, yyyy');
  } catch {
    return 'Recent';
  }
}

export function BlogPostClient({ post, relatedPosts }: { post: any; relatedPosts: any[] }) {
  const [stats, setStats] = useState<any>({
    likeCount: 0,
    comments: [],
    userInteractions: { isLiked: false, isBookmarked: false },
  });
  const [commentForm, setCommentForm] = useState({ name: '', text: '' });
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  useEffect(() => {
    async function loadStats() {
      const visitorId = localStorage.getItem('prism_visitor_id') || 'anonymous';
      const s = await getBlogStats(post.id, visitorId);
      setStats(s);
    }
    loadStats();
  }, [post.id]);

  const handleLike = async () => {
    const visitorId = localStorage.getItem('prism_visitor_id') || 'anonymous';
    const res = await toggleLike(post.id, visitorId);
    if (res.success) {
      setStats((prev: any) => ({
        ...prev,
        likeCount: res.action === 'liked' ? prev.likeCount + 1 : Math.max(0, prev.likeCount - 1),
        userInteractions: { ...prev.userInteractions, isLiked: res.action === 'liked' },
      }));
      toast({ title: res.action === 'liked' ? 'Liked!' : 'Removed Like' });
    } else {
      toast({
        variant: 'destructive',
        title: 'Action Failed',
        description: res.error || 'Could not update like. Please try again.',
      });
    }
  };

  const handleBookmark = async () => {
    const visitorId = localStorage.getItem('prism_visitor_id') || 'anonymous';
    const res = await toggleBookmark(post.id, visitorId);
    if (res.success) {
      setStats((prev: any) => ({
        ...prev,
        userInteractions: { ...prev.userInteractions, isBookmarked: res.action === 'bookmarked' },
      }));
      toast({ title: res.action === 'bookmarked' ? 'Saved to Bookmarks' : 'Removed from Bookmarks' });
    } else {
      toast({
        variant: 'destructive',
        title: 'Action Failed',
        description: res.error || 'Could not update bookmark. Please try again.',
      });
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = commentForm.name.trim();
    const cleanText = commentForm.text.trim();
    if (!cleanName || !cleanText) {
      toast({
        variant: 'destructive',
        title: 'Missing Details',
        description: 'Please enter your name and a comment before posting.',
      });
      return;
    }

    setIsSubmittingComment(true);
    const res = await addComment(post.id, cleanName, cleanText);
    if (res.success) {
      toast({ title: 'Comment Posted!' });
      setCommentForm({ name: '', text: '' });
      const visitorId = localStorage.getItem('prism_visitor_id') || 'anonymous';
      const updatedStats = await getBlogStats(post.id, visitorId);
      setStats(updatedStats);
    } else {
      toast({
        variant: 'destructive',
        title: 'Comment Failed',
        description: res.error || 'Could not post your comment. Please try again.',
      });
    }
    setIsSubmittingComment(false);
  };

  const sanitizedContent = (post.content || '').replace(/^\s*#\s+[^\r\n]+[\r\n]+/, '');
  const rawHtml =
    typeof marked.parse === 'function' ? (marked.parse(sanitizedContent) as string) : sanitizedContent;

  const copyIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;
  const checkIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;

  const htmlContent = rawHtml.replace(
    /<pre><code([^>]*)>([\s\S]*?)<\/code><\/pre>/g,
    (_: string, attrs: string, code: string) => {
      const highlighted = code.replace(
        /(&quot;.*?&quot;|&#39;.*?&#39;|'[^']*'|"[^"]*")|\b(return|new|const|let|var|if|else|function)\b|\b(true|false|null|undefined)\b|(\.[a-zA-Z_$][\w$]*)|\b([a-zA-Z_$][\w$]*)(?=\s*\()/g,
        (match: string, str: string, kw: string, bool: string, prop: string, fn: string) => {
          if (str) return `<span class="vscode-str">${str}</span>`;
          if (kw) return `<span class="vscode-kw">${kw}</span>`;
          if (bool) return `<span class="vscode-bool">${bool}</span>`;
          if (prop) return `.<span class="vscode-prop">${prop.slice(1)}</span>`;
          if (fn) return `<span class="vscode-fn">${fn}</span>`;
          return match;
        }
      );
      return `<div class="code-block-wrap"><pre><code${attrs}>${highlighted}</code></pre><button type="button" class="code-copy-btn">${copyIconSvg}<span>Copy</span></button></div>`;
    }
  );

  const formattedDate = formatSafeDate(post.published_at || post.created_at);

  const handleProseClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const btn = (e.target as HTMLElement).closest('.code-copy-btn') as HTMLButtonElement | null;
    if (!btn) return;
    const wrap = btn.closest('.code-block-wrap');
    const code = wrap?.querySelector('code')?.textContent || wrap?.querySelector('pre')?.textContent || '';
    navigator.clipboard.writeText(code).then(() => {
      btn.innerHTML = `${checkIconSvg}<span>Copied!</span>`;
      setTimeout(() => {
        btn.innerHTML = `${copyIconSvg}<span>Copy</span>`;
      }, 1500);
    });
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt || post.title,
          url: window.location.href,
        });
      } catch {
        // user cancelled
      }
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast({ title: 'Link Copied!', description: 'Article URL copied to clipboard.' });
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Prism Web Studio, I just read "${post.title}" and would like a free quote for my project.`
  );

  return (
    <article className="pt-28 sm:pt-32 pb-24 px-4 sm:px-6 max-w-4xl mx-auto space-y-6">
      {/* 1. Back Navigation Arrow */}
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-bold text-neutral-600 hover:text-neutral-950 transition group"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          <span>Back to Insights &amp; Guides</span>
        </Link>
      </div>

      {/* 2. Category Badge */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-300 text-neutral-900 text-xs font-mono font-bold uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-950"></span>
          <span>Guide : {post.category || 'Engineering'}</span>
        </span>
      </div>

      {/* 3. Featured Image (16:9 / 21:9 Aspect Frame) */}
      <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-lg overflow-hidden border border-neutral-200 bg-neutral-100 shadow-sm">
        <Image
          src={post.image_url || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop'}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* 4. Article Title */}
      <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-neutral-950 leading-[1.18] tracking-tight">
        {post.title}
      </h1>

      {/* 5. Unified Metadata & Social Actions Row (Single Row Layout) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-3.5 border-b border-neutral-200">
        {/* Left Side: Author Avatar, Name, Date, Read Time */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-semibold text-neutral-700">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-neutral-950 text-white flex items-center justify-center text-xs font-black shrink-0">
              {post.author_name ? post.author_name.charAt(0).toUpperCase() : 'P'}
            </div>
            <span className="font-bold text-neutral-950 text-xs sm:text-sm">
              {post.author_name || 'Prince Yadav'}
            </span>
          </div>

          <span className="text-neutral-300 hidden sm:inline">•</span>

          <div className="flex items-center gap-1.5 text-neutral-600">
            <Calendar size={13} className="text-neutral-950" />
            <span>{formattedDate}</span>
          </div>

          <span className="text-neutral-300 hidden sm:inline">•</span>

          <div className="flex items-center gap-1.5 text-neutral-600">
            <Clock size={13} className="text-neutral-950" />
            <span>6 min read</span>
          </div>
        </div>

        {/* Right Side: Like Counter, Share, Bookmark */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Like Button */}
          <button
            type="button"
            onClick={handleLike}
            className={cn(
              'inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full text-xs font-bold border transition-all duration-200 active:scale-95',
              stats.userInteractions.isLiked
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50 hover:border-neutral-400'
            )}
            title="Like this article"
          >
            <Heart
              size={13}
              className={cn(stats.userInteractions.isLiked ? 'fill-rose-600 text-rose-600' : 'text-neutral-700')}
            />
            <span>{stats.likeCount}</span>
          </button>

          {/* Discussion Quick Jump */}
          <button
            type="button"
            onClick={() => document.getElementById('discussion')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full text-xs font-bold border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 hover:border-neutral-400 transition active:scale-95"
            title="Jump to Discussion"
          >
            <MessageCircle size={13} />
            <span>{stats.comments.length}</span>
          </button>

          {/* Share Button */}
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share article"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 hover:border-neutral-400 transition active:scale-95"
            title="Share Article"
          >
            <Share2 size={14} />
          </button>

          {/* Bookmark Button */}
          <button
            type="button"
            onClick={handleBookmark}
            aria-label={stats.userInteractions.isBookmarked ? 'Remove bookmark' : 'Save bookmark'}
            className={cn(
              'inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border transition-all duration-200 active:scale-95',
              stats.userInteractions.isBookmarked
                ? 'bg-neutral-950 text-white border-neutral-950'
                : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50 hover:border-neutral-400'
            )}
            title="Save Bookmark"
          >
            <Bookmark size={14} className={cn(stats.userInteractions.isBookmarked && 'fill-current text-white')} />
          </button>
        </div>
      </div>

      {/* 6. Article Body Content */}
      <div className="pt-2">
        <section
          className="prose prose-neutral prose-lg max-w-none text-neutral-800 leading-relaxed"
          onClick={handleProseClick}
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </div>

      {/* 7. Consultation & Free Quote CTA Box */}
      <section className="mt-14 rounded-lg bg-[#09090B] text-white border border-neutral-800 p-6 sm:p-10 space-y-5">
        <div className="space-y-2.5">
          <span className="inline-block px-3 py-1 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-300 text-[11px] font-bold uppercase tracking-wider">
            Free Consultation &amp; Quote
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Planning a High-Converting Website for Your Business?
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Get a custom Next.js build in 5–7 working days with technical SEO, Google Maps optimization, and WhatsApp lead capture built in.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
          <Link
            href="/contact?type=project"
            className="px-6 py-3.5 bg-white text-neutral-950 hover:bg-neutral-100 active:scale-95 font-bold rounded-lg transition inline-flex items-center justify-center gap-2 text-sm min-h-[48px]"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={`https://wa.me/918601825502?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 active:scale-95 font-bold rounded-lg transition inline-flex items-center justify-center gap-2 text-sm min-h-[48px]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </section>

      {/* 8. Community Discussion */}
      <section id="discussion" className="mt-16 pt-12 border-t border-neutral-200">
        <h2 className="text-2xl font-black text-neutral-950 mb-8">Community Discussion</h2>
        <div className="bg-neutral-50 rounded-lg p-6 md:p-8 mb-10 border border-neutral-200">
          <form onSubmit={handleCommentSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Input
                aria-label="Your Name"
                placeholder="Your Name"
                value={commentForm.name}
                onChange={(e) => setCommentForm((prev) => ({ ...prev, name: e.target.value }))}
                className="bg-white h-12 rounded-lg border-neutral-300 focus:border-neutral-950 w-full"
                required
              />
              <p className="text-xs text-neutral-500">
                No email required — only your display name and comment are shown publicly.
              </p>
            </div>
            <Textarea
              aria-label="Your comment"
              placeholder="Share your thoughts or ask a technical question..."
              value={commentForm.text}
              onChange={(e) => setCommentForm((prev) => ({ ...prev, text: e.target.value }))}
              className="bg-white min-h-[100px] rounded-lg border-neutral-300 focus:border-neutral-950"
              required
            />
            <Button
              disabled={isSubmittingComment}
              className="w-full rounded-lg bg-neutral-950 hover:bg-neutral-800 h-12 text-sm font-bold text-white shadow-sm"
            >
              {isSubmittingComment ? (
                <Loader2 className="animate-spin w-4 h-4" />
              ) : (
                <>
                  <Send size={16} className="mr-2" /> Post Comment
                </>
              )}
            </Button>
          </form>
        </div>

        <div className="space-y-6">
          {stats.comments.map((c: any) => (
            <div key={c.id} className="p-6 rounded-lg border border-neutral-200 bg-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-800 text-xs font-bold">
                  {c.author_name ? c.author_name[0]?.toUpperCase() : 'U'}
                </div>
                <div>
                  <span className="font-bold text-neutral-950 text-sm block">{c.author_name}</span>
                  <span className="text-[10px] text-neutral-500 uppercase">{formatSafeDate(c.created_at)}</span>
                </div>
              </div>
              <p className="text-neutral-700 text-sm">{c.content}</p>
            </div>
          ))}
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="mt-20 pt-12 border-t border-neutral-200">
          <h2 className="text-2xl font-black text-neutral-950 mb-8">Related Local Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rp) => (
              <Link key={rp.id} href={`/blog/${rp.slug}`} className="group block">
                <Card className="h-full border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-950 hover:shadow-lg transition-all">
                  <div className="relative h-36 overflow-hidden">
                    <Image
                      src={rp.image_url || 'https://picsum.photos/seed/rp/600/400'}
                      alt={rp.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-5 space-y-2">
                    <p className="text-neutral-900 text-[10px] font-bold uppercase">{rp.category}</p>
                    <h3 className="font-bold text-neutral-950 line-clamp-2 text-sm group-hover:underline">
                      {rp.title}
                    </h3>
                    <div className="pt-2 flex items-center text-xs text-neutral-800 font-bold gap-1">
                      Read Guide <ArrowRight size={12} />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
