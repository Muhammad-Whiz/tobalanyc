'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { Heart, Lightbulb, Users, HandHeart } from 'lucide-react';

const values = [
  { icon: Heart, label: 'Kindness', hebrew: 'חסד' },
  { icon: Lightbulb, label: 'Curiosity', hebrew: 'סקרנות' },
  { icon: Users, label: 'Community', hebrew: 'קהילה' },
  { icon: HandHeart, label: 'Respect', hebrew: 'כבוד' },
];

export default function JewishLife() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="jewish-life" ref={ref} className="bg-navy py-20 sm:py-28 lg:py-32 relative overflow-hidden">
      {/* Decorative Hebrew letter */}
      <div className="absolute top-10 left-10 font-serif text-[18rem] text-ivory/[0.03] leading-none select-none pointer-events-none hidden lg:block">
        ש
      </div>
      <div className="absolute bottom-10 right-10 font-serif text-[14rem] text-ivory/[0.03] leading-none select-none pointer-events-none hidden lg:block">
        ת
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold text-sm font-medium tracking-[0.15em] uppercase">
            Jewish Heritage
          </span>
          <h2 className="font-serif text-ivory text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3">
            Rooted in Jewish Values
          </h2>
        </motion.div>

        {/* Values */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-16">
          {values.map((val, i) => (
            <motion.div
              key={val.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full bg-ivory/10 flex items-center justify-center mx-auto mb-3">
                <val.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-ivory font-semibold text-base mb-1">{val.label}</h3>
              <span className="font-serif text-gold/60 text-lg">{val.hebrew}</span>
            </motion.div>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative aspect-[4/3] rounded-xl overflow-hidden"
          >
            <Image
              src="/images/schoolhouse/shabbat.jpg"
              alt="Shabbat celebration at the Schoolhouse"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-navy/20" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-serif text-gold text-2xl font-semibold mb-3">
                Shabbat Celebrations
              </h3>
              <p className="text-ivory/75 leading-relaxed">
                Fridays are particularly special with joyous Shabbos celebrations to close each
                week. Children experience the warmth and beauty of Shabbat traditions — candles,
                challah, songs, and blessings — creating meaningful connections to Jewish heritage.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-gold text-2xl font-semibold mb-3">
                Aleph-Bet &amp; Jewish Learning
              </h3>
              <p className="text-ivory/75 leading-relaxed">
                Jewish learning is naturally woven into each day. Children learn the Aleph-Bet
                during morning meeting, celebrate Jewish holidays throughout the year, and develop
                a joyful connection to their heritage through songs, stories, and traditions.
              </p>
            </div>
            <div className="bg-ivory/5 rounded-lg p-5 border border-ivory/10">
              <p className="text-ivory/70 text-sm leading-relaxed italic">
                &ldquo;We welcome families of all faiths and backgrounds. Our Jewish values of
                kindness, community, and respect are universal — they enrich every child&apos;s
                experience.&rdquo;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
