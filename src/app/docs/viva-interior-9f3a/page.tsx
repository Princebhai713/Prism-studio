import type { Metadata } from 'next';
import VivaInteriorProposal from '@/components/proposal/VivaInteriorProposal';

export const metadata: Metadata = {
  title: 'Viva Interior - वेबसाइट प्रोजेक्ट की आवश्यकताएं और कोटेशन',
  description:
    'Viva Interior वेबसाइट प्रोजेक्ट की आवश्यकताएं, ₹22,000 कोटेशन और पेमेंट शेड्यूल — Prism Web Studio.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function VivaInteriorDocPage() {
  return <VivaInteriorProposal />;
}
