'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    q: 'What ages do you accept?',
    a: 'We welcome children from 3 months through 5 years old.',
  },
  {
    q: 'What are your hours?',
    a: 'Monday through Friday, 8:00 AM to 5:00 PM.',
  },
  {
    q: 'What does a typical day look like?',
    a: 'Our day follows a familiar routine: arrival and free play, group activities like art and cooking, morning meeting with singing and the Aleph-Bet, snack, outdoor play, lunch, rest time, and afternoon activities. Fridays feature special Shabbat celebrations. Each day provides the security of a consistent schedule.',
  },
  {
    q: 'Do you provide meals?',
    a: 'We provide healthy snacks including fruit and a healthy carbohydrate. Parents provide lunch for their children.',
  },
  {
    q: 'Is the school inclusive?',
    a: 'Yes, we welcome families of all faiths and backgrounds. Our Jewish values of kindness, community, and respect are universal and enrich every child\'s experience.',
  },
  {
    q: 'How do you communicate with parents?',
    a: 'We work closely with children\'s families who are our partners in growing their child with love. We maintain close partnerships with families through regular communication.',
  },
  {
    q: 'How do I schedule a visit?',
    a: 'Please reach out to us at 917-436-2244 or use our contact form below. We\'d love to show you the Schoolhouse!',
  },
  {
    q: 'Are you licensed?',
    a: 'Yes, we are a licensed group family daycare.',
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="faq" ref={ref} className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sage text-sm font-medium tracking-[0.15em] uppercase">
            Questions
          </span>
          <h2 className="font-serif text-navy text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-cream rounded-lg border border-gold/10 px-5 sm:px-6 data-[state=open]:border-gold/25 transition-colors"
              >
                <AccordionTrigger className="text-navy font-semibold text-left text-sm sm:text-base hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-charcoal/70 text-sm sm:text-base leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
