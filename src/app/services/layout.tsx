import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Explore our agency-level web development, UI/UX design, custom SaaS engineering, and AI automation integration services.',
  alternates: {
    canonical: 'https://prismwebstudio.mintx.online/services',
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
