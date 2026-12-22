'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Sparkles,
  Puzzle,
  UserCheck,
  Users,
  Heart,
  BookOpen,
  Palette,
} from 'lucide-react';

const pillars = [
  {
    icon: Sparkles,
    title: 'Child-led learning',
    desc: 'An emergent curriculum that follows each child\'s natural curiosity and interests.',
  },
  {
    icon: Puzzle,
    title: 'Play & exploration',
    desc: 'Learning through hands-on sensory experiences, imaginative play, and discovery.',
  },
  {
    icon: UserCheck,
    title: 'Individual attention',
    desc: 'Small group size ensures every child is truly seen, known, and supported.',
  },
  {
    icon: Users,
    title: 'Social development',
    desc: 'Guiding children through separation, socialization, and growing independence.',
  },
  {
    icon: Heart,
    title: 'Emotional development',
    desc: 'Building secure attachments and encouraging emotional expression and resilience.',
  },
  {
    icon: BookOpen,
    title: 'Jewish learning',
    desc: 'Rooted in Jewish values, traditions, and the Aleph-Bet, welcoming all families.',
  },
  {
    icon: Palette,
    title: 'Creative expression',
    desc: 'Art, music, cooking, and storytelling woven into every day.',
  },
];

export default function Philosophy() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="philosophy" ref={ref} className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sage text-sm font-medium tracking-[0.15em] uppercase">
            Our Approach
          </span>
          <h2 className="font-serif text-navy text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold mt-3 leading-tight">
            Every child is wonderfully different.
            <br />
            <span className="italic text-terracotta/90">So is our approach.</span>
          </h2>
        </motion.div>

        {/* Philosophy Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-charcoal/70 text-base sm:text-lg leading-relaxed">
            We glean methodologies from time honored educators, psychologists, and medical doctors.
            We combine their expertise with our personal experience as parents and our years of
            classroom experience as teachers. We do not believe there is any one right way to teach
            a child or for a child to learn — instead we ask ourselves:{' '}
            <em className="text-navy font-medium">what is best for this particular child?</em>
          </p>
        </motion.div>

        {/* Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
              className="bg-cream rounded-lg p-5 sm:p-6 border border-gold/15 hover:border-gold/30 hover:shadow-md transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-sage/10 flex items-center justify-center mb-4 group-hover:bg-sage/15 transition-colors">
                <pillar.icon className="w-5 h-5 text-sage" />
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-gold font-serif text-sm font-semibold">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-navy font-semibold text-base">{pillar.title}</h3>
              </div>
              <p className="text-charcoal/60 text-sm leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
