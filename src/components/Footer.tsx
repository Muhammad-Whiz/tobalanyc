'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';

const footerLinks = [
  { label: 'About', href: '/about' },
  { label: 'Approach', href: '/approach' },
  { label: 'Programs', href: '/programs' },
  { label: 'Jewish Life', href: '/jewish-life' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-ivory/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Logo & About */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/schoolhouse/logo.png"
                alt="Morah Jordana's Schoolhouse"
                width={36}
                height={36}
                className="h-9 w-9"
              />
              <div>
                <span className="font-serif text-ivory font-semibold text-sm">
                  Morah Jordana&apos;s
                </span>
                <span className="font-serif text-ivory/60 text-xs block">Schoolhouse</span>
              </div>
            </div>
            <p className="text-ivory/50 text-sm leading-relaxed">
              An inclusive Jewish group family daycare caring for children ages 3 months to 5
              years old, welcoming families of all faiths and backgrounds.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-ivory font-semibold text-sm mb-4">Navigate</h4>
            <nav className="grid grid-cols-2 gap-x-4 gap-y-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-ivory/50 hover:text-ivory text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-ivory font-semibold text-sm mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold/70" />
                <span className="text-sm text-ivory/50">
                  3801 Hudson Manor Terrace
                  <br />
                  Bronx, NY 10463
                </span>
              </div>
              <a
                href="tel:9174362244"
                className="flex items-center gap-2 text-ivory/50 hover:text-ivory text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-gold/70" />
                917-436-2244
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-ivory font-semibold text-sm mb-4">Hours</h4>
            <p className="text-ivory/50 text-sm">
              Monday – Friday
              <br />
              8:00 AM – 5:00 PM
            </p>
            <div className="mt-4 text-ivory/40 text-xs">
              <span className="font-serif text-gold/50 text-base">שבת שלום</span>
              <br />
              Fridays feature Shabbat celebrations
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-ivory/40 text-xs">
            &copy; {new Date().getFullYear()} Morah Jordana&apos;s Schoolhouse. All rights reserved.
          </p>
          <p className="text-ivory/30 text-xs">
            Riverdale, Bronx, New York City
          </p>
        </div>
      </div>
    </footer>
  );
}
