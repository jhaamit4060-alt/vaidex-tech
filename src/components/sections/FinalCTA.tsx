'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles, Zap, Shield, CheckCircle } from 'lucide-react';

const benefits = [
  { icon: Sparkles, title: 'Free Discovery Call', description: 'No-obligation 30-minute consultation to understand your needs' },
  { icon: Zap, title: 'Rapid Prototyping', description: 'Working prototype in 2-3 weeks for validated learning' },
  { icon: Shield, title: 'Fixed-Price Options', description: 'Predictable budgets with clear scope and deliverables' },
  { icon: CheckCircle, title: '90-Day Warranty', description: 'Post-launch support and bug fixes included' },
];

const patternSvg = `<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="#9C92AC" fill-opacity="0.03"><path d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/></g></g></svg>`;

export function FinalCTA() {
  return (
    <section className="py-20 lg:py-32 bg-neutral-900 dark:bg-neutral-950 relative overflow-hidden" aria-labelledby="cta-heading">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-600/10 via-transparent to-purple-600/10" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5QzkyQUMiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTR2Mmg0djRoMnYtNGg0di0yaC00em0wLTMwVjBIMlY0SDZ2Mmg0djRoMlY2aDZWNGg2VjRINnptMC0zMFYwSDZ2NEg2VjJoNHY0aDJWNmg2VjRINnoiLz48L2c+PC9nPjwvc3ZnPg==')]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-medium mb-4">
            Let&apos;s Build Together
          </span>
          <h2 id="cta-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Ready to Move Your <span className="text-brand-300">Business Forward</span>?
          </h2>
          <p className="text-lg text-neutral-300 max-w-3xl mx-auto leading-relaxed">
            Every great partnership starts with a conversation. Tell us about your challenges, goals, and vision — we&apos;ll share how we can help.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center p-6">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="h-6 w-6 text-brand-300" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-white mb-2">{benefit.title}</h3>
              <p className="text-neutral-400 text-sm">{benefit.description}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.2 }}
          className="relative max-w-2xl mx-auto"
        >
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-12 backdrop-blur-xl">
            <form action="/api/contact" method="POST" className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-neutral-300 mb-2">
                    Full Name <span className="text-brand-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-2">
                    Business Email <span className="text-brand-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-neutral-300 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                    placeholder="Acme Inc."
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-neutral-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="industry" className="block text-sm font-medium text-neutral-300 mb-2">
                    Industry <span className="text-brand-400" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="industry"
                    name="industry"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all appearance-none bg-no-repeat bg-right pr-10"
                    style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23737373\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E")' }}
                  >
                    <option value="">Select your industry</option>
                    <option value="healthcare">Healthcare & Clinics</option>
                    <option value="hospitality">Hospitality & Hotels</option>
                    <option value="education">Education & Coaching</option>
                    <option value="retail-ecommerce">Retail & E-commerce</option>
                    <option value="real-estate">Real Estate & Property</option>
                    <option value="professional-services">Professional Services</option>
                    <option value="technology">Technology & Startups</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-neutral-300 mb-2">
                    Service Needed <span className="text-brand-400" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all appearance-none bg-no-repeat bg-right pr-10"
                    style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23737373\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E")' }}
                  >
                    <option value="">Select a service</option>
                    <option value="business-automation">Business Automation & CRM</option>
                    <option value="custom-software">Custom Software & SaaS Development</option>
                    <option value="website-ecommerce">Website & E-commerce Solutions</option>
                    <option value="ai-solutions">AI-Powered Business Solutions</option>
                    <option value="not-sure">Not sure — need consultation</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-neutral-300 mb-2">
                  Estimated Budget <span className="text-brand-400" aria-hidden="true">*</span>
                </label>
                <select
                  id="budget"
                  name="budget"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all appearance-none bg-no-repeat bg-right pr-10"
                  style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23737373\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E")' }}
                >
                  <option value="">Select budget range</option>
                  <option value="under-25k">Under ₹25,000</option>
                  <option value="25k-50k">₹25,000 - ₹50,000</option>
                  <option value="50k-1l">₹50,000 - ₹1,00,000</option>
                  <option value="1l-3l">₹1,00,000 - ₹3,00,000</option>
                  <option value="3l-5l">₹3,00,000 - ₹5,00,000</option>
                  <option value="5l-10l">₹5,00,000 - ₹10,00,000</option>
                  <option value="10l-25l">₹10,00,000 - ₹25,00,000</option>
                  <option value="25l-plus">₹25,00,000+</option>
                  <option value="discuss">Let&apos;s discuss first</option>
                </select>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-neutral-300 mb-2">
                  Project Description <span className="text-brand-400" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all resize-y min-h-[120px]"
                  placeholder="Tell us about your project, challenges, timeline, and any specific requirements..."
                />
              </div>

              <Button type="submit" size="xl" className="w-full gap-2" aria-label="Submit project enquiry">
                Let&apos;s Build Something Meaningful
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>

              <p className="text-center text-sm text-neutral-500">
                By submitting, you agree to our <a href="/privacy-policy" className="underline hover:text-brand-300">Privacy Policy</a> and <a href="/terms" className="underline hover:text-brand-300">Terms of Service</a>.
              </p>
            </form>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-neutral-500 mb-4">Prefer to start with email?</p>
          <a href="mailto:hello@techvantage.io" className="inline-flex items-center gap-2 text-brand-300 hover:text-brand-200 font-medium">
            hello@techvantage.io
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}