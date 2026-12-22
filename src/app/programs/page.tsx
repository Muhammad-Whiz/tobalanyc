import type { Metadata } from 'next';
import ProgramsPage from './ProgramsPage';

export const metadata: Metadata = {
  title: 'Programs',
  description: 'Our classrooms serve infants (3–12 months), toddlers (1–2 years), and preschoolers (2–5 years) with individual attention in a nurturing environment.',
  openGraph: {
    description: 'Infant, toddler, and preschool programs in a warm Jewish family daycare.',
    url: 'https://www.jordanaschoolhouse.com/programs',
  },
};

export default function Programs() {
  return <ProgramsPage />;
}
