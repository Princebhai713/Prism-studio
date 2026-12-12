import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQs & Help Center',
  description:
    'Answers to common questions about Prism Web Studio project timelines, Next.js web development, pricing, SEO deliverables, and post-launch support.',
  alternates: {
    canonical: 'https://prismwebstudio.mintx.online/faqs',
  },
};

export default function FaqsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
