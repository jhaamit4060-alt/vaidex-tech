import { Metadata } from 'next';
import { Hero } from '@/components/hero/Hero';
import { TrustedBy } from '@/components/sections/TrustedBy';
import { ServicesPreview } from '@/components/sections/ServicesPreview';
import { AboutUsPreview } from '@/components/sections/AboutUsPreview';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { CompanyStatistics } from '@/components/sections/CompanyStatistics';
import { IndustriesWeServe } from '@/components/sections/IndustriesWeServe';
import { FeaturedProjects } from '@/components/portfolio/FeaturedProjects';
import { HowWeWork } from '@/components/sections/HowWeWork';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQSection } from '@/components/sections/FAQSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { generateMetadata, siteConfig } from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: siteConfig.tagline,
  description: siteConfig.description,
});

export default function HomePage() {
  return (
    <>
      {/* 02. HERO */}
      <Hero />

      {/* 03. TRUSTED BY — CLIENT LOGOS */}
      <TrustedBy />

      {/* 04. OUR SERVICES */}
      <ServicesPreview />

      {/* 05. ABOUT US */}
      <AboutUsPreview />

      {/* 06. WHY CHOOSE US */}
      <WhyChooseUs />

      {/* 07. COMPANY STATISTICS — ANIMATED COUNTERS */}
      <CompanyStatistics />

      {/* 08. INDUSTRIES WE SERVE */}
      <IndustriesWeServe />

      {/* 09. PORTFOLIO */}
      <FeaturedProjects />

      {/* 10. HOW WE WORK — ANIMATED PROCESS */}
      <HowWeWork />

      {/* 11. WHAT OUR CLIENTS SAY */}
      <Testimonials />

      {/* 12. FAQ */}
      <FAQSection />

      {/* 13. CONTACT FORM */}
      <ContactSection />
    </>
  );
}
