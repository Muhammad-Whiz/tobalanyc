import type { Metadata } from 'next';
import FAQPage from './FAQPage';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about Morah Jordana\'s Schoolhouse — ages, hours, meals, inclusivity, licensing, and how to schedule a visit.',
  openGraph: {
    description: 'Common questions about our Jewish family daycare in Riverdale.',
    url: 'https://www.jordanaschoolhouse.com/faq',
  },
};

export default function FAQ() {
  return <FAQPage />;
}
