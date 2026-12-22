'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, Phone } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';

const navItems = [
  { label: 'About', href: '/about' },
  { label: 'Approach', href: '/approach' },
  { label: 'Programs', href: '/programs' },
  { label: 'Jewish Life', href: '/jewish-life' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // On inner pages, always show solid background
  const isHome = pathname === '/';
  const showSolid = !isHome || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        showSolid
          ? 'bg-ivory/95 backdrop-blur-md shadow-sm border-b border-gold/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/images/schoolhouse/logo.png"
              alt="Morah Jordana's Schoolhouse"
              width={44}
              height={44}
              className="h-9 w-9 lg:h-11 lg:w-11 transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span
                className={`font-serif text-base lg:text-lg font-semibold leading-tight transition-colors ${
                  showSolid ? 'text-navy' : 'text-ivory'
                }`}
              >
                Morah Jordana&apos;s
              </span>
              <span
                className={`font-serif text-xs lg:text-sm leading-tight transition-colors ${
                  showSolid ? 'text-navy/70' : 'text-ivory/80'
                }`}
              >
                Schoolhouse
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'text-terracotta bg-terracotta/5'
                      : showSolid
                      ? 'text-navy/80 hover:text-navy hover:bg-navy/5'
                      : 'text-ivory/90 hover:text-ivory hover:bg-ivory/10'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:9174362244"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                showSolid ? 'text-navy/70' : 'text-ivory/80'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              917-436-2244
            </a>
            <Link href="/contact">
              <Button className="bg-terracotta hover:bg-terracotta/90 text-ivory rounded-lg px-5 py-2.5 text-sm font-semibold shadow-sm">
                Schedule a Visit
              </Button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden flex items-center gap-2">
            <Link href="/contact">
              <Button className="bg-terracotta hover:bg-terracotta/90 text-ivory rounded-lg px-3 py-2 text-xs font-semibold">
                Visit
              </Button>
            </Link>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  className={`p-2 rounded-md transition-colors ${
                    showSolid ? 'text-navy' : 'text-ivory'
                  }`}
                  aria-label="Open menu"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[300px] bg-ivory border-l border-gold/20 p-0"
              >
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between p-5 border-b border-gold/15">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/images/schoolhouse/logo.png"
                        alt="Schoolhouse logo"
                        width={36}
                        height={36}
                        className="h-9 w-9"
                      />
                      <div>
                        <span className="font-serif text-navy font-semibold text-sm">
                          Morah Jordana&apos;s
                        </span>
                        <span className="font-serif text-navy/70 text-xs block">
                          Schoolhouse
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Nav Items */}
                  <nav className="flex-1 overflow-y-auto py-4">
                    {navItems.map((item, i) => (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.3 }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`block w-full text-left px-6 py-3.5 font-medium text-base transition-colors ${
                            pathname === item.href
                              ? 'text-terracotta bg-terracotta/5'
                              : 'text-navy/80 hover:text-navy hover:bg-cream/60'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    ))}
                  </nav>

                  {/* Mobile Footer */}
                  <div className="p-5 border-t border-gold/15 space-y-3">
                    <a
                      href="tel:9174362244"
                      className="flex items-center gap-2 text-navy/70 text-sm"
                    >
                      <Phone className="w-4 h-4" />
                      917-436-2244
                    </a>
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                      <Button className="w-full bg-terracotta hover:bg-terracotta/90 text-ivory rounded-lg py-3 font-semibold">
                        Schedule a Visit
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
