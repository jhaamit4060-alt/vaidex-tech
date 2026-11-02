'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from '@/lib/utils';
import { contactFormSchema, budgetOptions, industryOptions, serviceOptions, type ContactFormData } from '@/lib/validation';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Form';
import { Card } from '@/components/ui/Card';
import { CheckCircle, AlertCircle, Loader2, Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';

export function ContactPage() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Something went wrong. Please try again.');
      }

      setSubmitStatus('success');
      reset();
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Failed to submit form. Please try again.');
    }
  };

  return (
    <>
      <section className="relative py-24 lg:py-36 bg-neutral-50 dark:bg-neutral-950 overflow-hidden" aria-labelledby="contact-hero-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-purple-500/10 dark:from-indigo-500/5 dark:to-purple-500/5" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-4">
              Get in Touch
            </span>
            <h1 id="contact-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-neutral-900 dark:text-white mb-6">
              Let&apos;s Build Something <br />
              <span className="gradient-text">Meaningful</span>
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Every great partnership starts with a conversation. Tell us about your challenges, goals, and vision — we&apos;ll share how we can help.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white dark:bg-neutral-950" aria-labelledby="contact-info-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            <div className="text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-950/30 flex items-center justify-center mx-auto mb-4">
                <Mail className="h-7 w-7 text-brand-600 dark:text-brand-400" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Email Us</h3>
              <p className="text-neutral-600 dark:text-neutral-400">hello@techvantage.io</p>
              <p className="text-neutral-600 dark:text-neutral-400">We typically respond within 24 hours.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-950/30 flex items-center justify-center mx-auto mb-4">
                <Phone className="h-7 w-7 text-brand-600 dark:text-brand-400" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Call Us</h3>
              <p className="text-neutral-600 dark:text-neutral-400">+91 80 1234 5678</p>
              <p className="text-neutral-600 dark:text-neutral-400">Mon-Fri, 9AM-6PM IST</p>
            </div>

            <div className="text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-950/30 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-7 w-7 text-brand-600 dark:text-brand-400" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Visit Us</h3>
              <p className="text-neutral-600 dark:text-neutral-400">Bangalore, Karnataka, India</p>
              <p className="text-neutral-600 dark:text-neutral-400">Remote-first, global reach.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="grid lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2">
              <Card variant="elevated" padding="lg">
                <h2 id="contact-info-heading" className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-6">
                  Send Us a Message
                </h2>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 flex items-start gap-3"
                    role="alert"
                  >
                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-green-800 dark:text-green-200">Message Sent Successfully!</p>
                      <p className="text-green-700 dark:text-green-300 text-sm">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                    </div>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 flex items-start gap-3"
                    role="alert"
                  >
                    <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-red-800 dark:text-red-200">Something Went Wrong</p>
                      <p className="text-red-700 dark:text-red-300 text-sm">{errorMessage}</p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input
                      label="Full Name"
                      placeholder="John Doe"
                      error={errors.fullName?.message}
                      {...register('fullName')}
                      required
                    />
                    <Input
                      label="Company Name"
                      placeholder="Acme Inc."
                      {...register('companyName')}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input
                      label="Business Email"
                      type="email"
                      placeholder="john@company.com"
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
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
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

                  <Select
                    label="Estimated Budget"
                    placeholder="Select budget range"
                    options={budgetOptions}
                    error={errors.budget?.message}
                    {...register('budget')}
                    required
                  />

                  <Textarea
                    label="Project Description"
                    placeholder="Tell us about your project, challenges, timeline, and any specific requirements..."
                    rows={5}
                    error={errors.description?.message}
                    {...register('description')}
                    required
                  />

                  <Button type="submit" size="xl" className="w-full gap-2" disabled={isSubmitting || submitStatus === 'submitting'}>
                    {submitStatus === 'submitting' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Let&apos;s Build Something Meaningful
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </>
                    )}
                  </Button>

                  <p className="text-center text-sm text-neutral-500 dark:text-neutral-400">
                    By submitting, you agree to our{' '}
                    <a href="/privacy-policy" className="underline hover:text-brand-600 dark:hover:text-brand-400">Privacy Policy</a>{' '}
                    and{' '}
                    <a href="/terms" className="underline hover:text-brand-600 dark:hover:text-brand-400">Terms of Service</a>.
                  </p>
                </form>
              </Card>
            </div>

            <div>
              <Card variant="outlined" padding="lg" className="h-full sticky top-24">
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">What Happens Next?</h3>
                <ol className="space-y-6" role="list">
                  <li className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold">1</div>
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-white mb-1">We Review</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">Our team reviews your enquiry within 4 business hours.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold">2</div>
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-white mb-1">Discovery Call</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">We schedule a 30-min call to understand your needs deeply.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold">3</div>
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-white mb-1">Proposal</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">We send a detailed proposal with scope, timeline, and pricing.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold">4</div>
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-white mb-1">Kickoff</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">Once approved, we start with a structured kickoff workshop.</p>
                    </div>
                  </li>
                </ol>

                <div className="mt-8 pt-8 border-t border-neutral-200 dark:border-neutral-800">
                  <h4 className="font-medium text-neutral-900 dark:text-white mb-4">Prefer Direct Contact?</h4>
                  <div className="space-y-3">
                    <a href="mailto:hello@techvantage.io" className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      <Mail className="h-5 w-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                      <span>hello@techvantage.io</span>
                    </a>
                    <a href="tel:+918012345678" className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      <Phone className="h-5 w-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                      <span>+91 80 1234 5678</span>
                    </a>
                    <a href="https://linkedin.com/company/techvantage" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      <svg className="h-5 w-5 text-brand-600 dark:text-brand-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}