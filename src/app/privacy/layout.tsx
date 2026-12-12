import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read the Prism Web Studio Privacy Policy and Identity Protection Protocol detailing how we collect, process, and safeguard your personal data.',
  alternates: {
    canonical: 'https://prismwebstudio.mintx.online/privacy',
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
