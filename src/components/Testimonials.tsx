'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'Thank you for creating the special environment that allowed our daughter to thrive. We feel so blessed knowing she was in such great hands.',
    attribution: 'T.B.',
    years: '2015–2016',
  },
  {
    quote: 'Our child has grown and thrived in every way, and we know so much of it has been because of the love, care and thoughtfulness of your school.',
    attribution: 'T.A.',
    years: '2016–2018',
  },
  {
    quote: 'Our daughter had such a beautiful transition this year and so much is due to how comfortable and loved you all made her feel. Thank you!',
    attribution: 'J.A.',
    years: '2017–2018',
  },
  {
    quote: 'The warmth, love patience and gentle nature at the schoolhouse is truly a gift. Our children have blossomed under your care.',
    attribution: 'S.F.',
    years: '2015–2018',
  },
  {
    quote: 'Our son is so happy when he comes home from after a day at the schoolhouse...Thank you for the amazing program you designed and run and for the special care you give to each child!',
    attribution: 'E.B.',
    years: '2014–2015',
  },
  {
    quote: 'Words cannot express how thankful we are that we found you. From his first day of school through today, you have shaped who our son has become.',
    attribution: 'E.R.',
    years: '2013–2016',
  },
  {
    quote: 'We cannot thank you enough for all the love, care and nurturing that you have provided. You open your home as a warm and happy place for our children to come to every day.',
    attribution: 'D.C.',
    years: '2017–2018',
  },
  {
    quote: 'I am 100% positive that our child has developed so quickly because of the amazing enviornment and always showered with so much attention and love.',
    attribution: 'A.G.',
    years: '2016–2017',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" ref={ref} className="bg-cream py-20 sm:py-28 lg:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sage text-sm font-medium tracking-[0.15em] uppercase">
            Parent Voices
          </span>
          <h2 className="font-serif text-navy text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3">
            Loved by Schoolhouse Families
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <div className="min-h-[280px] sm:min-h-[240px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="w-full text-center"
              >
                <Quote className="w-10 h-10 text-gold/40 mx-auto mb-6" />
                <blockquote className="font-serif text-navy/85 text-xl sm:text-2xl lg:text-3xl italic leading-relaxed max-w-3xl mx-auto mb-6">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </blockquote>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-terracotta font-semibold text-sm">
                    — {testimonials[current].attribution}
                  </span>
                  <span className="text-charcoal/40 text-sm">
                    {testimonials[current].years}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ivory hover:bg-ivory/80 border border-gold/15 flex items-center justify-center text-navy/60 hover:text-navy transition-colors -ml-2 sm:-ml-4"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ivory hover:bg-ivory/80 border border-gold/15 flex items-center justify-center text-navy/60 hover:text-navy transition-colors -mr-2 sm:-mr-4"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current ? 'bg-terracotta w-6' : 'bg-charcoal/20 hover:bg-charcoal/40'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* NYT mention */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-ivory rounded-full px-5 py-2.5 border border-gold/20">
            <span className="text-navy font-serif font-semibold text-sm italic">
              The New York Times
            </span>
            <span className="text-charcoal/50 text-sm">Featured</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
