'use client';

import SiteLayout from '@/components/SiteLayout';
import PageTransition from '@/components/PageTransition';
import PageHeader from '@/components/PageHeader';
import Philosophy from '@/components/Philosophy';
import PlaySpace from '@/components/PlaySpace';

export default function ApproachPage() {
  return (
    <SiteLayout>
      <PageTransition>
        <PageHeader
          title="Our Approach"
          subtitle="Every child is wonderfully different. So is our approach."
          backgroundImage="/images/schoolhouse/art-supplies.jpg"
          breadcrumb="Approach"
        />
        <Philosophy />
        <PlaySpace />
      </PageTransition>
    </SiteLayout>
  );
}
