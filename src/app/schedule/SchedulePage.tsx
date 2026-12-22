'use client';

import SiteLayout from '@/components/SiteLayout';
import PageTransition from '@/components/PageTransition';
import PageHeader from '@/components/PageHeader';
import DailySchedule from '@/components/DailySchedule';

export default function SchedulePage() {
  return (
    <SiteLayout>
      <PageTransition>
        <PageHeader
          title="A Day at Schoolhouse"
          subtitle="Structured routine with room for wonder"
          backgroundImage="/images/schoolhouse/interior-warm.jpg"
          breadcrumb="Schedule"
        />
        <DailySchedule />
      </PageTransition>
    </SiteLayout>
  );
}
