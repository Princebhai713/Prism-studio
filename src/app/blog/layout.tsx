import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Insights & Blog',
  description: 'Stay updated with the latest trends in web development, AI integration, and digital design from the Prism Web Studio team.',
  alternates: {
    canonical: 'https://prismwebstudio.mintx.online/blog',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
