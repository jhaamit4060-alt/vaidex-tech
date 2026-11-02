'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { clients } from '@/data/clients';
import { projects } from '@/data/projects';
import { Marquee } from '@/components/ui/Marquee';

export function TrustIndicators() {
  const featuredClients = clients.filter(c => c.featured);
  const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '15+', label: 'Industries Served' },
    { value: '98%', label: 'Client Retention' },
    { value: '24/7', label: 'Support Available' },
  ];

  const marqueeItems = [
    ...featuredClients.map(client => ({
      name: client.name,
      logo: client.logo,
      website: client.website,
    })),
    ...projects
      .filter(p => p.featured && !p.isClientProject)
      .map(project => ({
        name: project.title,
        logo: `/projects/${project.id}-logo.svg`,
        website: project.liveUrl,
      })),
  ];

  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-neutral-950 border-y border-neutral-200 dark:border-neutral-800" aria-labelledby="trust-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 id="trust-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Trusted by Growing Businesses
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            We&apos;ve partnered with ambitious teams across healthcare, hospitality, education, and retail to build technology that delivers real results.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6">
              <div className="text-4xl sm:text-5xl font-bold text-brand-600 dark:text-brand-400 mb-2">{stat.value}</div>
              <div className="text-neutral-600 dark:text-neutral-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-6 text-center">
            Our Clients & Partners
          </h3>
          <Marquee items={marqueeItems} speed={35} />
        </motion.div>
      </div>
    </section>
  );
}