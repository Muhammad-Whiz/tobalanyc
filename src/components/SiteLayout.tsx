'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal font-sans">
      <Navigation />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
