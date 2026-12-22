'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Baby, Heart, Home } from 'lucide-react';

const items = [
  {
    icon: Baby,
    title: '3 MONTHS — 5 YEARS',
    subtitle: 'Infant · Toddler · Preschool',
  },
  {
    icon: Heart,
    title: 'INCLUSIVE',
    subtitle: 'Welcoming families of all backgrounds',
  },
  {
    icon: Home,
    title: 'FAMILY DAYCARE',
    subtitle: 'Personal attention in a nurturing environment',
  },
];

export default function TrustStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="trust-strip" ref={ref} className="bg-ivory border-y border-gold/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-gold/20">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 px-0 sm:px-8 first:sm:pl-0 last:sm:pr-0"
            >
              <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-sage" />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-navy font-semibold text-sm tracking-wider">
                  {item.title}
                </h3>
                <p className="text-charcoal/60 text-sm mt-0.5">{item.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
