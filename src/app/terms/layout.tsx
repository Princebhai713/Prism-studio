import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Review the Prism Web Studio Terms & Conditions and Master Service Agreement covering project scope, payment milestones, and intellectual property.',
  alternates: {
    canonical: 'https://prismwebstudio.mintx.online/terms',
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
