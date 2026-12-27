import { Metadata } from 'next';
import { LegalPage } from '@/app/legal/LegalPage';
import { generateMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = generateMetadata({
  title: 'Privacy Policy',
  description: `${siteConfig.name} Privacy Policy - How we collect, use, and protect your personal information.`,
  canonical: '/privacy-policy',
  noIndex: true,
});

export default function PrivacyPolicyLayout() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="October 2, 2026"
      relatedLink={{ label: 'Terms of Service', href: '/terms' }}
      sections={[
        {
          heading: '1. Introduction',
          content: `VaidexTech ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services. Please read this policy carefully. If you do not agree with the terms of this policy, please do not access the site or use our services.`
        },
        {
          heading: '2. Information We Collect',
          content: `We collect information that you provide directly to us, including:\n\n• Personal identification information (name, email, phone number, company name)\n• Business information (industry, company size, project requirements)\n• Communication data (messages you send us via contact forms, email, or chat)\n• Technical data (IP address, browser type, operating system, pages visited, time spent)\n• Cookies and tracking technologies (see Section 6)`
        },
        {
          heading: '3. How We Use Your Information',
          content: `We use the information we collect for the following purposes:\n\n• To respond to your inquiries and provide customer support\n• To send you information about our services, updates, and offerings (with your consent)\n• To improve our website, services, and user experience\n• To analyze usage patterns and trends\n• To comply with legal obligations\n• To prevent fraud and ensure security`
        },
        {
          heading: '4. Information Sharing',
          content: `We do not sell your personal information. We may share your information in the following circumstances:\n\n• With your explicit consent\n• With service providers who perform services on our behalf (hosting, analytics, email)\n• To comply with legal obligations or protect our rights\n• In connection with a business transfer (merger, acquisition, sale of assets)\n\nAll third-party processors are bound by contractual obligations to protect your data.`
        },
        {
          heading: '5. Data Retention',
          content: `We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law. Contact form submissions are retained for 12 months. Analytics data is retained for 26 months.`
        },
        {
          heading: '6. Cookies and Tracking',
          content: `Our website uses cookies and similar tracking technologies to:\n\n• Essential cookies: Required for site functionality\n• Analytics cookies: Help us understand how visitors interact with our site (Google Analytics, Vercel Analytics)\n• Preference cookies: Remember your settings (theme, language)\n\nYou can control cookies through your browser settings. Disabling essential cookies may affect site functionality.`
        },
        {
          heading: '7. Data Security',
          content: `We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These include:\n\n• Encryption in transit (TLS 1.3) and at rest\n• Access controls and authentication\n• Regular security assessments\n• Employee training on data protection\n\nHowever, no method of transmission over the Internet is 100% secure.`
        },
        {
          heading: '8. Your Rights',
          content: `Depending on your jurisdiction, you may have the following rights:\n\n• Access your personal data\n• Rectify inaccurate data\n• Request erasure of your data\n• Restrict or object to processing\n• Data portability\n• Withdraw consent\n• Lodge a complaint with a supervisory authority\n\nTo exercise these rights, contact us at hello@vaidextech.com.`
        },
        {
          heading: '9. International Transfers',
          content: `Our services are hosted on servers in India and the United States (via Vercel, AWS). By using our services, you consent to the transfer of your information to these locations. We ensure appropriate safeguards are in place for cross-border transfers.`
        },
        {
          heading: '10. Children\'s Privacy',
          content: `Our services are not directed to individuals under 18. We do not knowingly collect personal information from children. If you believe we have collected information from a minor, please contact us immediately.`
        },
        {
          heading: '11. Changes to This Policy',
          content: `We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated "Last Updated" date. Continued use of our services after changes constitutes acceptance.`
        },
        {
          heading: '12. Contact Us',
          content: `If you have questions about this Privacy Policy or our data practices, contact us at:\n\n${siteConfig.name}\nEmail: ${siteConfig.email}\nLocation: ${siteConfig.location}`
        },
      ]}
    />
  );
}