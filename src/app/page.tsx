import { Metadata } from 'next';
import { Hero } from '@/components/hero/Hero';
import { TrustedBy } from '@/components/sections/TrustedBy';
import { ServicesPreview } from '@/components/sections/ServicesPreview';
import { FeaturedProjects } from '@/components/portfolio/FeaturedProjects';
import { EngagementModels } from '@/components/sections/EngagementModels';
import { SecurityAndSLA } from '@/components/sections/SecurityAndSLA';
import { IndustriesWeServe } from '@/components/sections/IndustriesWeServe';
import { HowWeWork } from '@/components/sections/HowWeWork';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQSection } from '@/components/sections/FAQSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { generateMetadata, generateFAQSchema } from '@/lib/seo';
import { faqs } from '@/data/faq';

export const metadata: Metadata = generateMetadata({
  title: 'VaidexTech — Custom Software, CRM & AI Automation',
  absoluteTitle: true,
  description:
    'Custom CRMs, WhatsApp & AI workflow automation, SaaS platforms, and e-commerce systems built for real ROI — 100% code ownership, zero per-user SaaS fees.',
  canonical: '/',
  keywords: [
    'custom software development company India',
    'custom CRM software',
    'AI business automation',
    'WhatsApp CRM automation',
    'SaaS development agency',
    'GST billing ERP',
  ],
});

export default function HomePage() {
  const faqSchema = generateFAQSchema(faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 01. HERO */}
      <Hero />

      {/* 02. TRUSTED BY — CLIENT LOGOS */}
      <TrustedBy />

      {/* 03. CORE DIVISIONS (visual cards) */}
      <ServicesPreview />

      {/* 04. SELECTED WORK — LIVE PROJECTS */}
      <FeaturedProjects />

      {/* 05. ENGAGEMENT MODELS & PRICING TRACKS */}
      <EngagementModels />

      {/* 06. SECURITY, OWNERSHIP & SLA (dark contrast band) */}
      <SecurityAndSLA />

      {/* 07. INDUSTRIES WE SERVE (visual cards) */}
      <IndustriesWeServe />

      {/* 08. DELIVERY WORKFLOW */}
      <HowWeWork />

      {/* 09. CLIENT TESTIMONIALS (warm ivory band) */}
      <Testimonials />

      {/* 10. FAQ */}
      <FAQSection />

      {/* 11. PROJECT BRIEF / CONTACT */}
      <ContactSection />
    </>
  );
}
