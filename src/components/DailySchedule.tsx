'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const schedule = [
  { time: '8:00 AM', label: 'Arrival & Welcome', desc: 'Meet and greet — children settle in' },
  { time: '9:00 AM', label: 'Morning Exploration', desc: 'Open-ended free play and activities of choice' },
  { time: '10:00 AM', label: 'Group Activity', desc: 'Hands-on sensory: art, cooking, and more' },
  { time: '10:30 AM', label: 'Morning Meeting', desc: 'Singing, movement, davening, ABC\'s, Aleph-Bet' },
  { time: '11:00 AM', label: 'Snack Time', desc: 'Fruit and a healthy carbohydrate' },
  { time: '11:30 AM', label: 'Outdoor Play', desc: 'Playground and outdoor adventures' },
  { time: '12:30 PM', label: 'Lunch', desc: 'Nourishing midday meal' },
  { time: '1:00 PM', label: 'Rest / Nap Time', desc: 'Soothing lullabies and back rubbing' },
  { time: '3:00 PM', label: 'Afternoon Activities', desc: 'Free play and creative exploration' },
  { time: '4:00 PM', label: 'Outdoor Fun', desc: 'More time outside in the fresh air' },
  { time: '5:00 PM', label: 'Goodbyes', desc: 'Pickup and end of the day' },
];

export default function DailySchedule() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="schedule" ref={ref} className="bg-cream py-20 sm:py-28 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sage text-sm font-medium tracking-[0.15em] uppercase">
            Daily Routine
          </span>
          <h2 className="font-serif text-navy text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3">
            A Day at the Schoolhouse
          </h2>
          <p className="text-charcoal/60 mt-4 max-w-2xl mx-auto">
            Each day has the same familiar schedule and routine, providing children with the
            security of knowing what comes next.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[4.5rem] sm:left-[6.5rem] top-0 bottom-0 w-px bg-gold/30" />

          <div className="space-y-0">
            {schedule.map((item, i) => (
              <motion.div
                key={item.time}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="relative flex gap-4 sm:gap-6 py-5 group"
              >
                {/* Time */}
                <div className="w-[4rem] sm:w-[6rem] text-right flex-shrink-0 pt-0.5">
                  <span className="text-terracotta font-semibold text-xs sm:text-sm tracking-wide">
                    {item.time}
                  </span>
                </div>

                {/* Dot */}
                <div className="relative flex-shrink-0 flex items-start justify-center w-4">
                  <div className="w-3 h-3 rounded-full bg-gold/40 border-2 border-gold group-hover:bg-terracotta group-hover:border-terracotta transition-colors mt-1.5" />
                </div>

                {/* Content */}
                <div className="flex-1 pb-2">
                  <h3 className="text-navy font-semibold text-sm sm:text-base">{item.label}</h3>
                  <p className="text-charcoal/55 text-xs sm:text-sm mt-0.5">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Friday Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 bg-ivory rounded-xl p-6 sm:p-8 border border-gold/20 text-center"
        >
          <span className="font-serif text-gold text-3xl mb-2 block">✡</span>
          <h3 className="font-serif text-navy text-xl sm:text-2xl font-semibold mb-2">
            Fridays Are Special
          </h3>
          <p className="text-charcoal/70 max-w-lg mx-auto">
            Each Friday closes with joyous Shabbos celebrations — candles, challah, songs, and
            blessings — bringing the week to a warm and meaningful close.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
