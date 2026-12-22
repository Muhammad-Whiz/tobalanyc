'use client';

import SiteLayout from '@/components/SiteLayout';
import PageTransition from '@/components/PageTransition';
import PageHeader from '@/components/PageHeader';
import Classrooms from '@/components/Classrooms';

export default function ProgramsPage() {
  return (
    <SiteLayout>
      <PageTransition>
        <PageHeader
          title="Our Classrooms"
          subtitle="Infants · Toddlers · Preschool — each nurtured with individual care"
          backgroundImage="/images/schoolhouse/classroom-1.jpg"
          breadcrumb="Programs"
        />
        <Classrooms />
      </PageTransition>
    </SiteLayout>
  );
}
