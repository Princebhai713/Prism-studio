import type { Metadata } from 'next';
import { getProposalAnalytics } from '@/lib/proposal-db';
import ProposalAnalyticsDashboard from '@/components/proposal/ProposalAnalyticsDashboard';
import { Lock } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Client Documents — Live Tracking Analytics',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminDocsAnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string; slug?: string }>;
}) {
  const params = await searchParams;
  const requiredKey = process.env.DOCS_ADMIN_KEY || process.env.ADMIN_SECRET;

  if (requiredKey && params.key !== requiredKey) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
        <div className="max-w-sm w-full bg-white border border-neutral-200 rounded-xl p-8 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5 text-neutral-900" />
          </div>
          <h1 className="text-lg font-black text-neutral-950">Protected Analytics</h1>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Is dashboard ko kholne ke liye valid <code className="font-mono font-bold text-neutral-900">?key=</code> parameter required hai.
          </p>
        </div>
      </div>
    );
  }

  const slug = params.slug || 'viva-interior';
  const summary = await getProposalAnalytics(slug);

  return (
    <ProposalAnalyticsDashboard
      initialData={summary}
      proposalPath="/docs/viva-interior-9f3a"
    />
  );
}
