'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Form';
import {
  contactFormSchema,
  industryOptions,
  serviceOptions,
  budgetOptions,
  type ContactFormData,
} from '@/lib/validation';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Mail, Phone, MapPin, Video } from 'lucide-react';
import { DiscoveryCallBooking } from '@/components/contact/DiscoveryCallBooking';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { companyInfo } from '@/data/company';
import { siteConfig } from '@/config/site';
import { trackEvent } from '@/lib/analytics';

export function ContactSection() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [showCallBooking, setShowCallBooking] = useState(false);
  const [preferredSlot, setPreferredSlot] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      industry: '',
      service: '',
      budget: '',
      description: '',
      website: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          ...(preferredSlot ? { preferredSlot } : {}),
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        trackEvent('contact_submit', { service: data.service, budget: data.budget, source: 'homepage' });
        setSubmitStatus('success');
        reset();
      } else {
        setSubmitStatus('error');
        setErrorMessage(result.message || 'Something went wrong. Please check your inputs and try again.');
      }
    } catch {
      setSubmitStatus('error');
      setErrorMessage('Network error: Unable to submit your enquiry. Please try again or email us directly.');
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#F8FAFC] dark:bg-neutral-950 border-t border-neutral-200/60 dark:border-neutral-800 relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="section-eyebrow inline-block text-brand-600 dark:text-brand-400 mb-3">
            Start a Conversation
          </span>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-5 tracking-tight"
          >
            Tell Us What You&apos;re Building
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Send a brief note about your workflow or project. An engineer will reply with a realistic scope, timeline, and ballpark cost within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 bg-white dark:bg-neutral-900/90 border border-neutral-200/60 dark:border-neutral-800 rounded-3xl p-6 sm:p-10 shadow-premium"
          >
            <AnimatePresence mode="wait">
              {submitStatus === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-12 px-4 text-center space-y-5"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">
                    Enquiry Received Successfully!
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300 max-w-md mx-auto">
                    Thank you for reaching out. We have received your project details and our engineering team will get back to you within 24 hours.
                  </p>
                  <Button
                    onClick={() => setSubmitStatus('idle')}
                    variant="outline"
                    className="mt-4"
                  >
                    Submit Another Enquiry
                  </Button>
                </motion.div>
              ) : (
                <form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                  noValidate
                >
                  {submitStatus === 'error' && (
                    <div
                      className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 flex items-start gap-3 text-sm text-red-700 dark:text-red-300"
                      role="alert"
                    >
                      <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Name and Company */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Input
                      label="Full Name"
                      placeholder="e.g. Rahul Sharma"
                      error={errors.fullName?.message}
                      {...register('fullName')}
                      required
                    />
                    <Input
                      label="Company Name"
                      placeholder="e.g. Acme Health Technologies"
                      error={errors.companyName?.message}
                      {...register('companyName')}
                      required
                    />
                  </div>

                  {/* Email and Phone */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Input
                      label="Business Email"
                      type="email"
                      placeholder="rahul@company.com"
                      error={errors.email?.message}
                      {...register('email')}
                      required
                    />
                    <Input
                      label="Phone Number"
                      type="tel"
                      placeholder="+91 98765 43210"
                      error={errors.phone?.message}
                      {...register('phone')}
                      required
                    />
                  </div>

                  {/* Industry and Service Needed */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Select
                      label="Industry"
                      placeholder="Select your industry"
                      options={industryOptions}
                      error={errors.industry?.message}
                      {...register('industry')}
                      required
                    />
                    <Select
                      label="Service Needed"
                      placeholder="Select a service division"
                      options={serviceOptions}
                      error={errors.service?.message}
                      {...register('service')}
                      required
                    />
                  </div>

                  {/* Estimated Budget */}
                  <Select
                    label="Estimated Budget"
                    placeholder="Select budget range"
                    options={budgetOptions}
                    error={errors.budget?.message}
                    {...register('budget')}
                    required
                  />

                  {/* Project Description */}
                  <Textarea
                    label="Project Description"
                    placeholder="Tell us about your project, current operational bottlenecks, desired timeline, and key requirements (min 50 characters)..."
                    rows={4}
                    error={errors.description?.message}
                    {...register('description')}
                    required
                  />

                  {/* Optional Discovery Call Slot */}
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setShowCallBooking(prev => !prev)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
                    >
                      <Video className="w-4 h-4" aria-hidden="true" />
                      {showCallBooking
                        ? 'Hide 20-min discovery call scheduler'
                        : preferredSlot
                          ? `Discovery call slot: ${preferredSlot} (change)`
                          : '+ Optional: Also pick a 20-min discovery call slot'}
                    </button>

                    {showCallBooking && (
                      <DiscoveryCallBooking
                        selectedSlot={preferredSlot}
                        onSelectSlot={setPreferredSlot}
                      />
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="xl"
                    className="w-full gap-2 text-base font-semibold"
                    disabled={submitStatus === 'submitting'}
                  >
                    {submitStatus === 'submitting' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        Transmitting Enquiry...
                      </>
                    ) : (
                      <>
                        Send Project Brief
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </>
                    )}
                  </Button>

                  <p className="text-center text-xs text-neutral-500 dark:text-neutral-400">
                    By submitting this form, you agree to our{' '}
                    <a href="/privacy-policy" className="underline hover:text-brand-600 dark:hover:text-brand-400">
                      Privacy Policy
                    </a>{' '}
                    and{' '}
                    <a href="/terms" className="underline hover:text-brand-600 dark:hover:text-brand-400">
                      Terms of Service
                    </a>.
                  </p>
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                    {...register('website')}
                  />
                </form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Contact Details & Reassurance Column */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 space-y-6">
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                Direct Communication
              </h3>
              
              <div className="space-y-4 text-sm">
                <a
                  href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Hi VaidexTech team, I would like to discuss a software / automation project.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition-colors font-semibold"
                >
                  <span className="flex items-center gap-3">
                    <WhatsAppIcon className="h-5 w-5 flex-shrink-0" />
                    <span>Instant WhatsApp Consultation</span>
                  </span>
                  <ArrowRight className="h-4 w-4 flex-shrink-0" />
                </a>

                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center gap-3.5 p-3 rounded-xl bg-white dark:bg-neutral-800/80 border border-neutral-200/60 dark:border-neutral-700/60 text-neutral-700 dark:text-neutral-200 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                >
                  <Mail className="h-5 w-5 text-brand-600 dark:text-brand-400 flex-shrink-0" />
                  <span className="font-mono">{companyInfo.email}</span>
                </a>

                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white dark:bg-neutral-800/80 border border-neutral-200/60 dark:border-neutral-700/60 text-neutral-700 dark:text-neutral-200">
                  <Phone className="h-5 w-5 text-brand-600 dark:text-brand-400 flex-shrink-0" />
                  <span>{companyInfo.phone}</span>
                </div>

                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white dark:bg-neutral-800/80 border border-neutral-200/60 dark:border-neutral-700/60 text-neutral-700 dark:text-neutral-200">
                  <MapPin className="h-5 w-5 text-brand-600 dark:text-brand-400 flex-shrink-0" />
                  <span>{companyInfo.address}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  What You Can Expect
                </h4>
                <ul className="space-y-2 text-xs text-neutral-600 dark:text-neutral-300">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 dark:bg-brand-400" />
                    Response within 24 business hours
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 dark:bg-brand-400" />
                    Confidential project discussion (NDA ready)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 dark:bg-brand-400" />
                    No aggressive sales pressure
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
