import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Exclude Internal Traffic',
  description: 'Internal team utility to exclude device traffic from analytics tracking.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ExcludeMeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
