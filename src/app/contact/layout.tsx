import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Ready to scale? Contact our team of experts to start your project or book a discovery call today.',
  alternates: {
    canonical: 'https://prismwebstudio.mintx.online/contact',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
