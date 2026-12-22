'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/schoolhouse/hero-bg.jpg')" }}
      />

      {/* Warm Overlay */}
      <div className="absolute inset-0 bg-navy/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/30 via-transparent to-navy/70" />

      {/* Decorative Hebrew letters */}
      <div className="absolute top-20 right-10 font-serif text-[12rem] text-ivory/[0.04] leading-none select-none pointer-events-none hidden xl:block">
        א
      </div>
      <div className="absolute bottom-20 left-10 font-serif text-[10rem] text-ivory/[0.03] leading-none select-none pointer-events-none hidden xl:block">
        ש
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block text-gold text-sm sm:text-base font-medium tracking-[0.2em] uppercase">
            Morah Jordana&apos;s Schoolhouse
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-ivory text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold leading-[1.1] mb-6 sm:mb-8"
        >
          Where little people
          <br />
          <span className="italic text-gold/90">grow into</span> big
          <br />
          possibilities.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-ivory/80 text-lg sm:text-xl md:text-2xl font-sans font-light max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          Jewish values. Individual attention. A home-like environment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            onClick={() => scrollToSection('#about')}
            className="bg-terracotta hover:bg-terracotta/90 text-ivory rounded-lg px-8 py-4 text-base font-semibold shadow-lg shadow-terracotta/20 min-w-[200px]"
          >
            Explore Our School
          </Button>
          <Button
            onClick={() => scrollToSection('#contact')}
            variant="outline"
            className="border-ivory/40 text-ivory hover:bg-ivory/10 hover:text-ivory rounded-lg px-8 py-4 text-base font-semibold min-w-[200px] bg-transparent"
          >
            Get in Touch
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <button
          onClick={() => scrollToSection('#trust-strip')}
          className="flex flex-col items-center gap-2 text-ivory/60 hover:text-ivory/80 transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-xs tracking-widest uppercase">Discover</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
