'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      childAge: (form.elements.namedItem('childAge') as HTMLInputElement).value,
      startDate: (form.elements.namedItem('startDate') as HTMLInputElement).value,
      referral: (form.elements.namedItem('referral') as HTMLInputElement).value,
      questions: (form.elements.namedItem('questions') as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSubmitted(true);
        toast.success('Inquiry sent! We\'ll be in touch soon.');
      } else {
        toast.error('Something went wrong. Please try again or call us directly.');
      }
    } catch {
      toast.error('Something went wrong. Please try again or call us directly.');
    }

    setSubmitting(false);
  };

  return (
    <section id="contact" ref={ref} className="bg-cream py-20 sm:py-28 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sage text-sm font-medium tracking-[0.15em] uppercase">
            Get in Touch
          </span>
          <h2 className="font-serif text-navy text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3">
            Come Meet Us
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="font-serif text-navy text-2xl font-semibold mb-3">
                Schedule a Visit
              </h3>
              <p className="text-charcoal/70 leading-relaxed">
                Come see the Schoolhouse for yourself. We&apos;d love to welcome you and show you
                where your child will learn, play, and grow.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="https://maps.google.com/?q=3801+Hudson+Manor+Terrace+Bronx+NY+10463"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <div className="w-10 h-10 rounded-lg bg-sage/10 flex items-center justify-center flex-shrink-0 group-hover:bg-sage/15 transition-colors">
                  <MapPin className="w-5 h-5 text-sage" />
                </div>
                <div>
                  <span className="text-navy font-medium text-sm">Address</span>
                  <p className="text-charcoal/70 text-sm mt-0.5 group-hover:text-charcoal transition-colors">
                    3801 Hudson Manor Terrace
                    <br />
                    Bronx, NY 10463
                  </p>
                </div>
              </a>

              <a href="tel:9174362244" className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-lg bg-sage/10 flex items-center justify-center flex-shrink-0 group-hover:bg-sage/15 transition-colors">
                  <Phone className="w-5 h-5 text-sage" />
                </div>
                <div>
                  <span className="text-navy font-medium text-sm">Phone</span>
                  <p className="text-charcoal/70 text-sm mt-0.5 group-hover:text-charcoal transition-colors">
                    917-436-2244
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-sage/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-sage" />
                </div>
                <div>
                  <span className="text-navy font-medium text-sm">Hours</span>
                  <p className="text-charcoal/70 text-sm mt-0.5">
                    Monday – Friday
                    <br />
                    8:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="bg-ivory rounded-xl p-8 sm:p-10 border border-gold/15 text-center">
                <CheckCircle className="w-12 h-12 text-sage mx-auto mb-4" />
                <h3 className="font-serif text-navy text-xl font-semibold mb-2">
                  Thank You!
                </h3>
                <p className="text-charcoal/70">
                  We&apos;ve received your inquiry and will be in touch soon.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-ivory rounded-xl p-6 sm:p-8 border border-gold/15 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-navy text-sm font-medium mb-1.5">
                      Parent/Guardian Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      className="bg-cream border-gold/20 focus:border-sage rounded-lg"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-navy text-sm font-medium mb-1.5">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="bg-cream border-gold/20 focus:border-sage rounded-lg"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone" className="text-navy text-sm font-medium mb-1.5">
                      Phone
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="bg-cream border-gold/20 focus:border-sage rounded-lg"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <Label htmlFor="childAge" className="text-navy text-sm font-medium mb-1.5">
                      Child&apos;s Age
                    </Label>
                    <Select name="childAge">
                      <SelectTrigger className="bg-cream border-gold/20 focus:border-sage rounded-lg">
                        <SelectValue placeholder="Select age range" />
                      </SelectTrigger>
                      <SelectContent className="bg-ivory">
                        <SelectItem value="3-6mo">3–6 months</SelectItem>
                        <SelectItem value="6-12mo">6–12 months</SelectItem>
                        <SelectItem value="1-2yr">1–2 years</SelectItem>
                        <SelectItem value="2-3yr">2–3 years</SelectItem>
                        <SelectItem value="3-5yr">3–5 years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startDate" className="text-navy text-sm font-medium mb-1.5">
                      Desired Start Date
                    </Label>
                    <Input
                      id="startDate"
                      name="startDate"
                      className="bg-cream border-gold/20 focus:border-sage rounded-lg"
                      placeholder="e.g. September 2025"
                    />
                  </div>
                  <div>
                    <Label htmlFor="referral" className="text-navy text-sm font-medium mb-1.5">
                      How did you hear about us?
                    </Label>
                    <Select name="referral">
                      <SelectTrigger className="bg-cream border-gold/20 focus:border-sage rounded-lg">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent className="bg-ivory">
                        <SelectItem value="word-of-mouth">Word of mouth</SelectItem>
                        <SelectItem value="google">Google search</SelectItem>
                        <SelectItem value="social-media">Social media</SelectItem>
                        <SelectItem value="neighborhood">Neighborhood walk-by</SelectItem>
                        <SelectItem value="nyt">New York Times</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="questions" className="text-navy text-sm font-medium mb-1.5">
                    Questions or Comments
                  </Label>
                  <Textarea
                    id="questions"
                    name="questions"
                    rows={4}
                    className="bg-cream border-gold/20 focus:border-sage rounded-lg resize-none"
                    placeholder="Tell us about your family or any questions you have..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-terracotta hover:bg-terracotta/90 text-ivory rounded-lg py-3 text-base font-semibold shadow-sm"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      Send Inquiry
                    </span>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
