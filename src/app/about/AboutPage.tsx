'use client';

import SiteLayout from '@/components/SiteLayout';
import PageTransition from '@/components/PageTransition';
import PageHeader from '@/components/PageHeader';
import MeetMorah from '@/components/MeetMorah';

export default function AboutPage() {
  return (
    <SiteLayout>
      <PageTransition>
        <PageHeader
          title="Meet Morah Jordana"
          subtitle="Our founder's vision of love, care, and community"
          backgroundImage="/images/schoolhouse/jordana-9.jpg"
          breadcrumb="About"
        />
        <MeetMorah />
      </PageTransition>
    </SiteLayout>
  );
}
