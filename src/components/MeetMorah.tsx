'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function MeetMorah() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" ref={ref} className="bg-cream py-20 sm:py-28 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/schoolhouse/jordana-portrait.jpg"
                alt="Morah Jordana"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold/40 rounded-tl-xl" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold/40 rounded-br-xl" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="text-sage text-sm font-medium tracking-[0.15em] uppercase">
              Our Founder
            </span>
            <h2 className="font-serif text-navy text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3 mb-6">
              Meet Morah Jordana
            </h2>

            <blockquote className="border-l-3 border-terracotta pl-5 mb-8">
              <p className="font-serif text-navy/80 text-lg sm:text-xl italic leading-relaxed">
                &ldquo;Our approach is simple. Love the child. Children need love to grow. When they
                feel safe and secure in their environment they can explore and take risks which is
                how they learn.&rdquo;
              </p>
            </blockquote>

            <div className="space-y-4 text-charcoal/75 leading-relaxed">
              <p>
                The Schoolhouse approach toward early childhood education is child centered and
                streamed from many sources. Learning happens naturally throughout the day and is
                seamlessly woven into our emergent curriculum. We guide and support children
                throughout their process of separation, socialization, and individuation and we
                encourage their burgeoning autonomy.
              </p>
              <p>
                We glean methodologies from time honored educators, psychologists, and medical
                doctors. We combine their expertise with our personal experience as parents and our
                years of classroom experience as teachers. We do not believe there is any one right
                way to teach a child or for a child to learn; instead we ask ourselves what is best
                for this particular child?
              </p>
              <p>
                We are eclectic in our choice of best strategies to help each child thrive. In
                addition we work closely with children&apos;s families who are our partners in growing
                their child with love.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
