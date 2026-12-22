'use client';

import SiteLayout from '@/components/SiteLayout';
import PageTransition from '@/components/PageTransition';
import PageHeader from '@/components/PageHeader';
import Contact from '@/components/Contact';

export default function ContactPage() {
  return (
    <SiteLayout>
      <PageTransition>
        <PageHeader
          title="Come Meet Us"
          subtitle="Schedule a visit and see the Schoolhouse for yourself"
          backgroundImage="/images/schoolhouse/hero-bg.jpg"
          breadcrumb="Contact"
        />
        <Contact />
      </PageTransition>
    </SiteLayout>
  );
}
