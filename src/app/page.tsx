'use client';

import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import SiteLayout from '@/components/SiteLayout';
import PageTransition from '@/components/PageTransition';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Heart, Star, BookOpen, Users, Camera, MessageCircle, Calendar } from 'lucide-react';

function SectionPreview({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  return (
    <SiteLayout>
      <PageTransition>
        <Hero />
        <TrustStrip />

        {/* Meet Morah Jordana Preview */}
        <SectionPreview>
          <section className="py-16 sm:py-24 bg-ivory">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/schoolhouse/jordana-portrait.jpg"
                    alt="Morah Jordana"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div>
                  <span className="text-terracotta font-sans text-sm font-semibold tracking-wider uppercase">
                    Our Founder
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-2 mb-4">
                    Meet Morah Jordana
                  </h2>
                  <blockquote className="border-l-2 border-gold pl-4 mb-4 text-charcoal/80 italic font-serif text-lg">
                    &ldquo;Our approach is simple. Love the child. Children need love to grow.&rdquo;
                  </blockquote>
                  <p className="text-charcoal/70 mb-6">
                    The Schoolhouse approach toward early childhood education is child centered and
                    streamed from many sources. Learning happens naturally throughout the day and is
                    seamlessly woven into our emergent curriculum.
                  </p>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-terracotta font-semibold hover:gap-3 transition-all"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </SectionPreview>

        {/* Our Approach Preview */}
        <SectionPreview>
          <section className="py-16 sm:py-24 bg-cream">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
              <span className="text-sage font-sans text-sm font-semibold tracking-wider uppercase">
                Our Approach
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-2 mb-6">
                Every child is wonderfully different.
              </h2>
              <p className="text-charcoal/70 text-lg max-w-2xl mx-auto mb-8">
                We do not believe there is any one right way to teach a child or for a child to
                learn — instead we ask ourselves: <em>what is best for this particular child?</em>
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {[
                  { icon: Heart, label: 'Child-led Learning' },
                  { icon: Star, label: 'Play & Exploration' },
                  { icon: BookOpen, label: 'Jewish Learning' },
                  { icon: Users, label: 'Individual Attention' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-ivory rounded-xl p-4 text-center border border-gold/15"
                  >
                    <item.icon className="w-6 h-6 text-terracotta mx-auto mb-2" />
                    <span className="text-navy text-sm font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/approach"
                className="inline-flex items-center gap-2 text-terracotta font-semibold hover:gap-3 transition-all"
              >
                Explore Our Approach <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </SectionPreview>

        {/* Programs Preview */}
        <SectionPreview>
          <section className="py-16 sm:py-24 bg-ivory">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <span className="text-sage font-sans text-sm font-semibold tracking-wider uppercase">
                  Programs
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-navy mt-2">
                  Our Classrooms
                </h2>
              </div>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Infants',
                    ages: '3–12 months',
                    img: '/images/schoolhouse/classroom-2.jpg',
                    desc: 'Gentle, nurturing care in a warm, home-like setting.',
                  },
                  {
                    title: 'Toddlers',
                    ages: '1–2 years',
                    img: '/images/schoolhouse/interior-warm.jpg',
                    desc: 'Exploration, language development, and growing independence.',
                  },
                  {
                    title: 'Preschool',
                    ages: '2–5 years',
                    img: '/images/schoolhouse/classroom-1.jpg',
                    desc: 'Structured learning woven into play and creative expression.',
                  },
                ].map((cls) => (
                  <div
                    key={cls.title}
                    className="group rounded-2xl overflow-hidden bg-cream border border-gold/10 hover:shadow-lg transition-shadow"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={cls.img}
                        alt={cls.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-terracotta text-xs font-semibold tracking-wider uppercase">
                        {cls.ages}
                      </span>
                      <h3 className="font-serif text-xl text-navy mt-1">{cls.title}</h3>
                      <p className="text-charcoal/60 text-sm mt-1">{cls.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-8">
                <Link
                  href="/programs"
                  className="inline-flex items-center gap-2 text-terracotta font-semibold hover:gap-3 transition-all"
                >
                  View All Programs <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        </SectionPreview>

        {/* Jewish Life Preview */}
        <SectionPreview>
          <section className="py-16 sm:py-24 bg-navy text-ivory">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
              <span className="font-serif text-gold text-base">שלום</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-ivory mt-3 mb-6">
                Rooted in Jewish Values
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {['Kindness', 'Curiosity', 'Community', 'Respect'].map((v) => (
                  <div
                    key={v}
                    className="bg-ivory/5 rounded-xl p-4 border border-ivory/10"
                  >
                    <span className="font-serif text-ivory text-lg">{v}</span>
                  </div>
                ))}
              </div>
              <p className="text-ivory/70 text-lg mb-8">
                Fridays feature joyous Shabbat celebrations. Children learn the Aleph-Bet,
                celebrate Jewish holidays, and grow in a community rooted in tradition.
              </p>
              <Link
                href="/jewish-life"
                className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all"
              >
                Explore Jewish Life <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </SectionPreview>

        {/* Gallery + Testimonials + Schedule Row */}
        <SectionPreview>
          <section className="py-16 sm:py-24 bg-cream">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid sm:grid-cols-3 gap-8">
                {/* Gallery Preview */}
                <div className="text-center">
                  <Camera className="w-8 h-8 text-terracotta mx-auto mb-3" />
                  <h3 className="font-serif text-2xl text-navy mb-2">Life at Schoolhouse</h3>
                  <div className="grid grid-cols-3 gap-1.5 mb-4">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <div key={n} className="aspect-square rounded-md overflow-hidden">
                        <Image
                          src={`/images/schoolhouse/gallery-${n}.jpg`}
                          alt={`Gallery preview ${n}`}
                          width={100}
                          height={100}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-2 text-terracotta font-semibold text-sm hover:gap-3 transition-all"
                  >
                    View Gallery <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Testimonials Preview */}
                <div className="text-center">
                  <MessageCircle className="w-8 h-8 text-terracotta mx-auto mb-3" />
                  <h3 className="font-serif text-2xl text-navy mb-2">Parent Voices</h3>
                  <blockquote className="font-serif text-charcoal/70 italic text-sm mb-2 border-l-2 border-gold pl-3 text-left">
                    &ldquo;Thank you for creating the special environment that allowed our daughter
                    to thrive.&rdquo;
                  </blockquote>
                  <p className="text-charcoal/50 text-xs mb-4 text-left">— T.B., 2015–2016</p>
                  <Link
                    href="/testimonials"
                    className="inline-flex items-center gap-2 text-terracotta font-semibold text-sm hover:gap-3 transition-all"
                  >
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Schedule Preview */}
                <div className="text-center">
                  <Calendar className="w-8 h-8 text-terracotta mx-auto mb-3" />
                  <h3 className="font-serif text-2xl text-navy mb-2">A Day With Us</h3>
                  <div className="space-y-2 text-left mb-4">
                    {[
                      { time: '8:00', label: 'Arrival' },
                      { time: '9:00', label: 'Free Play' },
                      { time: '10:30', label: 'Morning Meeting' },
                      { time: '11:30', label: 'Outdoor Play' },
                      { time: '1:00', label: 'Rest Time' },
                    ].map((item) => (
                      <div key={item.time} className="flex items-center gap-2 text-sm">
                        <span className="text-terracotta font-mono text-xs w-12">{item.time}</span>
                        <span className="text-charcoal/70">{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/schedule"
                    className="inline-flex items-center gap-2 text-terracotta font-semibold text-sm hover:gap-3 transition-all"
                  >
                    Full Schedule <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </SectionPreview>

        {/* Final CTA */}
        <SectionPreview>
          <section className="py-16 sm:py-24 bg-terracotta text-ivory text-center">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
              <h2 className="font-serif text-3xl sm:text-4xl mb-4">
                Come see the Schoolhouse for yourself.
              </h2>
              <p className="text-ivory/80 text-lg mb-8">
                Schedule a visit and experience the warmth of our community firsthand.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-ivory text-terracotta font-semibold px-8 py-4 rounded-xl text-lg hover:bg-ivory/90 transition-colors shadow-lg"
              >
                Schedule a Visit <ArrowRight className="w-5 h-5" />
              </Link>
              <div className="mt-8 text-ivory/60 text-sm">
                3801 Hudson Manor Terrace, Bronx, NY 10463 &middot; 917-436-2244
              </div>
            </div>
          </section>
        </SectionPreview>
      </PageTransition>
    </SiteLayout>
  );
}
