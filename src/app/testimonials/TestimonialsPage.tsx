'use client';

import SiteLayout from '@/components/SiteLayout';
import PageTransition from '@/components/PageTransition';
import PageHeader from '@/components/PageHeader';
import Testimonials from '@/components/Testimonials';

export default function TestimonialsPage() {
  return (
    <SiteLayout>
      <PageTransition>
        <PageHeader
          title="Loved by Schoolhouse Families"
          subtitle="Words from the heart enter the heart"
          backgroundImage="/images/schoolhouse/hero-bg.jpg"
          breadcrumb="Testimonials"
        />
        <Testimonials />
      </PageTransition>
    </SiteLayout>
  );
}
