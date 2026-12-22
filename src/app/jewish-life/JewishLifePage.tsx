'use client';

import SiteLayout from '@/components/SiteLayout';
import PageTransition from '@/components/PageTransition';
import PageHeader from '@/components/PageHeader';
import JewishLife from '@/components/JewishLife';

export default function JewishLifePage() {
  return (
    <SiteLayout>
      <PageTransition>
        <PageHeader
          title="Jewish Life"
          subtitle="Kindness, curiosity, community, and respect"
          backgroundImage="/images/schoolhouse/shabbat.jpg"
          breadcrumb="Jewish Life"
        />
        <JewishLife />
      </PageTransition>
    </SiteLayout>
  );
}
