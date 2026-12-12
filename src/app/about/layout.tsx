import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Prism Web Studio, a collective of designers and engineers building modern digital solutions for high-growth businesses.',
  alternates: {
    canonical: 'https://prismwebstudio.mintx.online/about',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
