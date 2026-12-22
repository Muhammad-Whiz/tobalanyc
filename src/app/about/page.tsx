import type { Metadata } from 'next';
import AboutPage from './AboutPage';

export const metadata: Metadata = {
  title: 'About',
  description: 'Meet Morah Jordana and learn about the Schoolhouse — an inclusive Jewish group family daycare nurturing children ages 3 months through 5 years in Riverdale, Bronx.',
  openGraph: {
    title: 'About',
    description: 'Meet Morah Jordana and learn about the Schoolhouse philosophy of love, care, and individual attention.',
    url: 'https://www.jordanaschoolhouse.com/about',
  },
};

export default function About() {
  return <AboutPage />;
}
