import type { Metadata } from 'next';
import JewishLifePage from './JewishLifePage';

export const metadata: Metadata = {
  title: 'Jewish Life',
  description: 'Rooted in Jewish values of kindness, curiosity, community, and respect. Shabbat celebrations, Aleph-Bet learning, and holiday traditions.',
  openGraph: {
    description: 'Jewish values, Shabbat celebrations, and traditions woven into daily life.',
    url: 'https://www.jordanaschoolhouse.com/jewish-life',
  },
};

export default function JewishLife() {
  return <JewishLifePage />;
}
