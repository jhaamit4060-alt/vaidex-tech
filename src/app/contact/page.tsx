import { Metadata } from 'next';
import { ContactPage } from '@/app/contact/ContactPage';
import { generateMetadata } from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'Contact Us',
  description: 'Get in touch with TechVantage Solutions. Discuss your project, request a quote, or learn more about our services.',
  canonical: '/contact',
});

export default function ContactLayout() {
  return <ContactPage />;
}