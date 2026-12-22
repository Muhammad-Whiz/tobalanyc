'use client';

import SiteLayout from '@/components/SiteLayout';
import PageTransition from '@/components/PageTransition';
import PageHeader from '@/components/PageHeader';
import FAQ from '@/components/FAQ';

export default function FAQPage() {
  return (
    <SiteLayout>
      <PageTransition>
        <PageHeader
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about the Schoolhouse"
          backgroundImage="/images/schoolhouse/hero-bg.jpg"
          breadcrumb="FAQ"
        />
        <FAQ />
      </PageTransition>
    </SiteLayout>
  );
}
