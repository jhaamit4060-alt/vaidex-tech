'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { clients } from '@/data/clients';
import { Marquee } from '@/components/ui/Marquee';

export function TrustedBy() {
  // Use genuine clients from clients.ts
  const verifiedClients = clients.filter(c => c.featured || c.projects.length > 0);

  const marqueeItems = verifiedClients.map(client => ({
    name: client.name,
    logo: client.logo,
    website: client.website,
  }));

  return (
    <section
      id="trusted-by"
      className="py-16 lg:py-24 bg-white dark:bg-neutral-950 border-b border-neutral-200/80 dark:border-neutral-800 scroll-mt-24"
      aria-labelledby="trusted-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 lg:mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-3">
            Our Client Network
          </span>
          <h2
            id="trusted-heading"
            className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4 tracking-tight"
          >
            Trusted by Growing Businesses
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            We partner with ambitious businesses to build technology that supports their operations and growth.
          </p>
        </motion.div>

        {/* Dynamic Continuous Marquee for smooth brand presence */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <Marquee items={marqueeItems} speed={40} />
        </motion.div>

        {/* Refined Client Badges Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {verifiedClients.slice(0, 6).map((client) => {
            const content = (
              <div className="flex flex-col items-center justify-center p-4 h-24 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/80 hover:border-brand-500/40 dark:hover:border-brand-500/40 hover:shadow-xs transition-all group">
                <div className="relative h-12 w-full max-w-[130px] flex items-center justify-center">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    width={130}
                    height={48}
                    className="max-h-11 w-auto object-contain transition-all duration-300 filter group-hover:scale-105"
                  />
                </div>
                <span className="sr-only">{client.name}</span>
              </div>
            );

            if (client.website) {
              return (
                <a
                  key={client.id}
                  href={client.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit official website of ${client.name}`}
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-xl"
                >
                  {content}
                </a>
              );
            }

            return <div key={client.id}>{content}</div>;
          })}
        </motion.div>
      </div>
    </section>
  );
}
