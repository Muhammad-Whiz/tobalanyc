'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const classrooms = [
  {
    title: 'Infants',
    ages: '3–12 months',
    image: '/images/schoolhouse/interior-warm.jpg',
    desc: 'Gentle, nurturing care in a warm, home-like setting. Individual feeding, sleeping, and bonding schedules.',
  },
  {
    title: 'Toddlers',
    ages: '1–2 years',
    image: '/images/schoolhouse/classroom-1.jpg',
    desc: 'Exploration, language development, and growing independence. Sensory play, music, and social beginnings.',
  },
  {
    title: 'Preschool',
    ages: '2–5 years',
    image: '/images/schoolhouse/classroom-2.jpg',
    desc: 'Structured learning woven into play. Kindergarten readiness, Jewish learning, and creative expression.',
  },
];

export default function Classrooms() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="classrooms" ref={ref} className="bg-cream py-20 sm:py-28 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sage text-sm font-medium tracking-[0.15em] uppercase">
            Programs
          </span>
          <h2 className="font-serif text-navy text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3">
            Our Classrooms
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {classrooms.map((room, i) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group rounded-xl overflow-hidden bg-ivory border border-gold/10 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={room.image}
                  alt={`${room.title} classroom at Morah Jordana's Schoolhouse`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <span className="text-gold text-xs font-medium tracking-widest uppercase">
                    {room.ages}
                  </span>
                  <h3 className="font-serif text-ivory text-2xl font-semibold mt-0.5">
                    {room.title}
                  </h3>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-charcoal/70 text-sm leading-relaxed">{room.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
