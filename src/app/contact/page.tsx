import type { Metadata } from 'next';
import ContactPage from './ContactPage';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Schedule a visit or get in touch with Morah Jordana\'s Schoolhouse. Located at 3801 Hudson Manor Terrace, Bronx, NY 10463. Call 917-436-2244.',
  openGraph: {
    description: 'Schedule a visit to our Jewish family daycare in Riverdale, Bronx.',
    url: 'https://www.jordanaschoolhouse.com/contact',
  },
};

export default function Contact() {
  return <ContactPage />;
}
