'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X } from 'lucide-react';

const galleryImages = [
  { src: '/images/schoolhouse/gallery-1.jpg', alt: 'Children engaged in classroom activity', category: 'classroom' },
  { src: '/images/schoolhouse/gallery-2.jpg', alt: 'Creative art exploration', category: 'art' },
  { src: '/images/schoolhouse/gallery-3.jpg', alt: 'Outdoor playtime', category: 'outdoors' },
  { src: '/images/schoolhouse/gallery-4.jpg', alt: 'Play and discovery', category: 'play' },
  { src: '/images/schoolhouse/gallery-5.jpg', alt: 'Community gathering', category: 'community' },
  { src: '/images/schoolhouse/gallery-6.jpg', alt: 'Learning together', category: 'classroom' },
  { src: '/images/schoolhouse/art-supplies.jpg', alt: 'Art supplies ready for creative expression', category: 'art' },
  { src: '/images/schoolhouse/outdoor-play.jpg', alt: 'Outdoor playground fun', category: 'outdoors' },
  { src: '/images/schoolhouse/hands-play.jpg', alt: 'Hands-on play and learning', category: 'play' },
  { src: '/images/schoolhouse/shabbat.jpg', alt: 'Shabbat celebration', category: 'community' },
  { src: '/images/schoolhouse/classroom-1.jpg', alt: 'Classroom environment', category: 'classroom' },
  { src: '/images/schoolhouse/interior-warm.jpg', alt: 'Warm interior of the Schoolhouse', category: 'play' },
];

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Classroom', value: 'classroom' },
  { label: 'Play', value: 'play' },
  { label: 'Art', value: 'art' },
  { label: 'Outdoors', value: 'outdoors' },
  { label: 'Community', value: 'community' },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [lightboxAlt, setLightboxAlt] = useState('');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const filtered =
    activeFilter === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <section id="gallery" ref={ref} className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="text-sage text-sm font-medium tracking-[0.15em] uppercase">
            Moments
          </span>
          <h2 className="font-serif text-navy text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3">
            Life at the Schoolhouse
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeFilter === f.value
                  ? 'bg-navy text-ivory shadow-sm'
                  : 'bg-cream text-charcoal/60 hover:text-navy hover:bg-cream/80'
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((img) => (
              <motion.button
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => {
                  setLightboxImg(img.src);
                  setLightboxAlt(img.alt);
                }}
                className="relative aspect-[4/3] rounded-lg overflow-hidden group cursor-pointer"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/20 transition-colors duration-300" />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-charcoal/90 flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxImg(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl max-h-[85vh] w-full aspect-[4/3] rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxImg}
                alt={lightboxAlt}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </motion.div>
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-ivory/10 hover:bg-ivory/20 flex items-center justify-center text-ivory transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
