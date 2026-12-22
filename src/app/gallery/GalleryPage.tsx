'use client';

import SiteLayout from '@/components/SiteLayout';
import PageTransition from '@/components/PageTransition';
import PageHeader from '@/components/PageHeader';
import Gallery from '@/components/Gallery';

export default function GalleryPage() {
  return (
    <SiteLayout>
      <PageTransition>
        <PageHeader
          title="Life at the Schoolhouse"
          subtitle="Moments of play, learning, creativity, and community"
          backgroundImage="/images/schoolhouse/gallery-1.jpg"
          breadcrumb="Gallery"
        />
        <Gallery />
      </PageTransition>
    </SiteLayout>
  );
}
