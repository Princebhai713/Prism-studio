import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Testimonials & Outcomes',
  description:
    'Read verified client testimonials and measurable business outcomes achieved by Prism Web Studio across Gorakhpur, Purvanchal, and India.',
  alternates: {
    canonical: 'https://prismwebstudio.mintx.online/testimonials',
  },
};

export default function TestimonialsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
