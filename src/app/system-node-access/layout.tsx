import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hardware Node Access',
  description: 'Internal hardware node exclusion utility for Prism Web Studio.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function SystemNodeAccessLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
