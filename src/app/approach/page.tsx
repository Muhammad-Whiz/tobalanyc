import type { Metadata } from 'next';
import ApproachPage from './ApproachPage';

export const metadata: Metadata = {
  title: 'Our Approach',
  description: 'Every child is wonderfully different. Our eclectic approach draws from time-honored educators, combining expertise with love to help each child thrive.',
  openGraph: {
    description: 'Child-centered early education rooted in love, play, and individual attention.',
    url: 'https://www.jordanaschoolhouse.com/approach',
  },
};

export default function Approach() {
  return <ApproachPage />;
}
