import type { Metadata } from 'next';
import TestimonialsPage from './TestimonialsPage';

export const metadata: Metadata = {
  title: 'Testimonials',
  description: 'Words from Schoolhouse families — heartfelt testimonials from parents who have trusted us with their children\'s care and growth.',
  openGraph: {
    description: 'Hear from families who have entrusted their children to the Schoolhouse.',
    url: 'https://www.jordanaschoolhouse.com/testimonials',
  },
};

export default function Testimonials() {
  return <TestimonialsPage />;
}
