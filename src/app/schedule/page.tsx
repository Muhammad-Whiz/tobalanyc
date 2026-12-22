import type { Metadata } from 'next';
import SchedulePage from './SchedulePage';

export const metadata: Metadata = {
  title: 'Daily Schedule',
  description: 'A structured yet flexible daily schedule: free play, group activities, morning meeting, outdoor play, rest, and Shabbat celebrations on Fridays.',
  openGraph: {
    description: 'See what a typical day looks like at the Schoolhouse.',
    url: 'https://www.jordanaschoolhouse.com/schedule',
  },
};

export default function Schedule() {
  return <SchedulePage />;
}
