import type { Metadata } from 'next';
import GalleryPage from './GalleryPage';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Life at the Schoolhouse — moments of play, learning, creativity, and community in our warm Riverdale daycare.',
  openGraph: {
    description: 'Moments of joy, learning, and community at the Schoolhouse.',
    url: 'https://www.jordanaschoolhouse.com/gallery',
  },
};

export default function Gallery() {
  return <GalleryPage />;
}
