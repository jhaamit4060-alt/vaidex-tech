'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useForm, type UseFormSetValue } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { siteConfig, contactCardConfig, processSteps } from '@/config/site';
import {
  contactFormSchema,
  budgetOptions,
  industryOptions,
  serviceOptions,
  resolveServiceParam,
  resolveIndustryParam,
  resolveBudgetParam,
  type ContactFormData,
} from '@/lib/validation';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Form';
import { Card } from '@/components/ui/Card';
import { CheckCircle, AlertCircle, Loader2, Mail, Phone, ArrowRight, Globe, MessageSquare, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { DiscoveryCallBooking } from '@/components/contact/DiscoveryCallBooking';
import { trackEvent } from '@/lib/analytics';

const iconMap = {
  mail: Mail,
  phone: Phone,
  globe: Globe,
} as const;

function ContactQueryPrefiller({ setValue }: { setValue: UseFormSetValue<ContactFormData> }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const resolvedService = resolveServiceParam(searchParams.get('service'));
    const resolvedIndustry = resolveIndustryParam(searchParams.get('industry'));
    const resolvedBudget = resolveBudgetParam(searchParams.get('budget'));

    if (resolvedService) setValue('service', resolvedService, { shouldValidate: false });
    if (resolvedIndustry) setValue('industry', resolvedIndustry, { shouldValidate: false });
    if (resolvedBudget) setValue('budget', resolvedBudget, { shouldValidate: false });
  }, [searchParams, setValue]);

  return null;
}

export function ContactPage() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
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
      preferredSlot: '',
      website: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, preferredSlot }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Something went wrong. Please try again.');
      }

      trackEvent('contact_submit', { service: data.service, budget: data.budget });
      setSubmitStatus('success');
      setPreferredSlot('');
      reset();
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Failed to submit form. Please try again.');
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-12 lg:py-20 xl:py-24 bg-neutral-50 dark:bg-neutral-950 overflow-hidden" aria-labelledby="contact-hero-heading">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/8 via-transparent to-purple-500/8 dark:from-indigo-500/4 dark:to-purple-500/4" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)', backgroundSize: '80px 80px' }} aria-hidden="true" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-3xl"
          >
            <span className="section-eyebrow inline-block text-brand-600 dark:text-brand-400 mb-4">
              Get in Touch
            </span>
            <h1 id="contact-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-neutral-900 dark:text-white mb-6">
              Tell Us What You&apos;re Building
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
              Share your workflow, timeline, and budget range. An engineer will review it and reply with a realistic scope and estimate.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-8 lg:py-12 bg-white dark:bg-neutral-950" aria-labelledby="contact-info-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {contactCardConfig.map((card, index) => {
              const Icon = iconMap[card.icon];
              return (
                <motion.article
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-300/50 dark:hover:border-brand-700/50 hover:shadow-lg hover:shadow-brand-500/10 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' }}>
                    <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">{card.title}</h3>
                  <p className="text-neutral-900 dark:text-white font-medium text-base mb-1.5">{card.primary}</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-5 leading-relaxed">{card.secondary}</p>
                  {card.href && card.hrefLabel && (
                    <a
                      href={card.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
                    >
                      {card.hrefLabel}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                  )}
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Contact Form + What Happens Next */}
      <section className="py-8 lg:py-16 bg-neutral-50 dark:bg-neutral-950" aria-labelledby="form-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[2fr_1fr] gap-8 lg:gap-12 items-start">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <Card variant="elevated" padding="lg" className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                <h2 id="form-heading" className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-2">
                  Send Us a Message
                </h2>
                <p className="text-neutral-600 dark:text-neutral-400 mb-6">Fill in the details below and we&apos;ll get back to you within one business day.</p>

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

                <Suspense fallback={null}>
                  <ContactQueryPrefiller setValue={setValue} />
                </Suspense>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Input
                      label="Full Name"
                      placeholder="e.g. Rahul Sharma"
                      error={errors.fullName?.message}
                      {...register('fullName')}
                      required
                    />
                    <Input
                      label="Company / Brand Name"
                      placeholder="e.g. Acme Health Technologies"
                      error={errors.companyName?.message}
                      {...register('companyName')}
                      required
                    />
                  </div>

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
                      label="Phone / WhatsApp Number"
                      type="tel"
                      placeholder="+91 98765 43210"
                      error={errors.phone?.message}
                      {...register('phone')}
                      required
                    />
                  </div>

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

                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                    {...register('website')}
                  />

                  <DiscoveryCallBooking
                    selectedSlot={preferredSlot}
                    onSelectSlot={setPreferredSlot}
                  />

                  <Button type="submit" size="xl" className="w-full gap-2" disabled={isSubmitting || submitStatus === 'submitting'}>
                    {submitStatus === 'submitting' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Project Brief
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </>
                    )}
                  </Button>

                  <p className="text-center text-sm text-neutral-500 dark:text-neutral-400">
                    By submitting, you agree to our{' '}
                    <a href={siteConfig.legal.privacyPolicyUrl} className="underline hover:text-brand-600 dark:hover:text-brand-400">Privacy Policy</a>{' '}
                    and{' '}
                    <a href={siteConfig.legal.termsOfServiceUrl} className="underline hover:text-brand-600 dark:hover:text-brand-400">Terms of Service</a>.
                  </p>
                </form>
              </Card>
            </motion.div>

            {/* What Happens Next Panel */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: 0.1 }}
              className="lg:sticky lg:top-28 lg:self-start"
            >
              <Card variant="outlined" padding="lg" className="bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl border-neutral-200 dark:border-neutral-800 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' }}>
                    <MessageSquare className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">What Happens Next?</h3>
                </div>

                <ol className="space-y-4 relative" role="list">
                  {/* Connecting line */}
                  <div className="absolute left-5 top-10 bottom-10 w-0.5 bg-gradient-to-b from-brand-500/30 to-transparent" aria-hidden="true" />
                  
                  {processSteps.map((step, index) => (
                    <motion.li
                      key={step.number}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + index * 0.1 }}
                      className="relative pl-14 flex gap-4"
                    >
                      <div className="absolute left-0 top-1 flex-shrink-0 w-10 h-10 rounded-full bg-white dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-sm font-bold relative z-10" style={{ color: '#4f46e5' }}>
                        {step.number}
                      </div>
                      <div className="flex-1 pt-1">
                        <h4 className="font-medium text-neutral-900 dark:text-white mb-1">{step.title}</h4>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{step.description}</p>
                      </div>
                    </motion.li>
                  ))}
                </ol>

                <div className="mt-6 pt-5 border-t border-neutral-200 dark:border-neutral-800 space-y-3">
                  <h4 className="font-medium text-neutral-900 dark:text-white">Prefer Instant Direct Contact?</h4>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Hi VaidexTech team, I would like to discuss a software / automation project.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition-colors font-medium text-sm"
                  >
                    <span className="flex items-center gap-2.5">
                      <WhatsAppIcon className="h-5 w-5 flex-shrink-0" />
                      Chat with an Architect on WhatsApp
                    </span>
                    <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                  </a>
                  <div className="space-y-3 pt-1">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                    >
                      <Mail className="h-4 w-4 text-brand-600 dark:text-brand-400 flex-shrink-0" aria-hidden="true" />
                      <span>{siteConfig.email}</span>
                    </a>
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                    >
                      <Phone className="h-4 w-4 text-brand-600 dark:text-brand-400 flex-shrink-0" aria-hidden="true" />
                      <span>{siteConfig.phone}</span>
                    </a>
                    <div className="flex items-center gap-2.5 text-xs text-neutral-500 dark:text-neutral-400 pt-1">
                      <ShieldCheck className="h-4 w-4 text-brand-600 dark:text-brand-400 flex-shrink-0" aria-hidden="true" />
                      <span>NDA-ready • 100% IP &amp; repository ownership</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.aside>
          </div>
        </div>
      </section>
    </>
  );
}