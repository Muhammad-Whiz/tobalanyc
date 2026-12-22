'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function PlaySpace() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-navy py-20 sm:py-28 lg:py-32 relative overflow-hidden">
      {/* Decorative Hebrew letter */}
      <div className="absolute top-10 right-16 font-serif text-[16rem] text-ivory/[0.03] leading-none select-none pointer-events-none hidden lg:block">
        ב
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-gold text-sm font-medium tracking-[0.15em] uppercase">
              Our Space
            </span>
            <h2 className="font-serif text-ivory text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3 mb-6">
              A Home Away From Home
            </h2>

            <div className="space-y-4 text-ivory/70 leading-relaxed">
              <p>
                Our play space has the comforts of home. We have a large cozy couch and welcoming
                armchair where children can cuddle up with a favorite book or relax with a favorite
                toy.
              </p>
              <p>
                To the children&apos;s delight we have special family members. There&apos;s our cat{' '}
                <span className="text-gold font-medium">Tubby</span> (who sneaks out for surprise
                visits and to be pet), and{' '}
                <span className="text-gold font-medium">Orangie</span> our senior fish (who&apos;s
                grown from a 3 gallon to a 20 gallon fish tank)!
              </p>
            </div>

            {/* Features */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Pretend Play', desc: 'Dress-up, kitchen, and baby corner' },
                { title: 'Building & Imagination', desc: 'Blocks, Magna-tiles, trains, and more' },
                { title: 'Cognitive Challenges', desc: 'Puzzles, gears, sorting, and stacking' },
                { title: 'Sensory Exploration', desc: 'Sensory tables, art, cooking, and play-dough' },
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="bg-ivory/5 rounded-lg p-4 border border-ivory/8"
                >
                  <h3 className="text-gold font-semibold text-sm mb-1">{feature.title}</h3>
                  <p className="text-ivory/50 text-xs">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/schoolhouse/hands-play.jpg"
                alt="Children playing at the Schoolhouse"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-gold/30 rounded-tr-xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-gold/30 rounded-bl-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
