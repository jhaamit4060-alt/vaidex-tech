import { Metadata } from 'next';
import { LegalPage } from '@/app/legal/LegalPage';
import { generateMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = generateMetadata({
  title: 'Terms of Service',
  description: 'VaidexTech Terms of Service - Terms and conditions governing the use of our website and services.',
  canonical: '/terms',
  noIndex: true,
});

export default function TermsLayout() {
  return (
    <LegalPage
      title="Terms of Service"
      lastUpdated="October 2, 2026"
      relatedLink={{ label: 'Privacy Policy', href: '/privacy-policy' }}
      sections={[
        {
          heading: '1. Acceptance of Terms',
          content: `By accessing or using the VaidexTech website ("Site") or engaging our services ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Site or Services.`
        },
        {
          heading: '2. Services Description',
          content: `VaidexTech provides technology consulting, software development, business automation, and digital product services. The specific scope of services for each engagement is defined in a separate Service Agreement or Statement of Work ("SOW"). These Terms govern your use of the Site and general relationship; project-specific terms are in the SOW.`
        },
        {
          heading: '3. Client Responsibilities',
          content: `As a client or prospective client, you agree to:\n\n• Provide accurate, complete, and timely information necessary for project execution\n• Grant access to systems, personnel, and resources as reasonably required\n• Make timely payments per the agreed schedule\n• Designate a project sponsor/point of contact with decision-making authority\n• Review and approve deliverables within agreed timeframes\n• Comply with applicable laws and regulations`
        },
        {
          heading: '4. Intellectual Property',
          content: `Unless otherwise agreed in writing in the SOW:\n\n• All deliverables, code, designs, and work product created for you ("Work Product") are your property upon full payment\n• We retain ownership of our pre-existing tools, frameworks, libraries, and methodologies ("Background IP")\n• You grant us a license to use Background IP incorporated in Work Product for the purpose of delivering Services\n• We may use anonymized project summaries for marketing/portfolio purposes (with your prior approval for identifiable details)`
        },
        {
          heading: '5. Confidentiality',
          content: `Both parties agree to keep confidential all non-public information disclosed during the engagement ("Confidential Information"). This includes business plans, technical data, customer lists, financial information, and trade secrets. Confidentiality obligations survive for 3 years post-engagement. Exceptions: publicly available info, independently developed info, legally required disclosures.`
        },
        {
          heading: '6. Fees and Payment',
          content: `• Fees are as specified in the SOW (fixed price, time & materials, or retainer)\n• Invoices are due within 15 days of receipt unless otherwise agreed\n• Late payments incur 1.5% monthly interest (18% annually)\n• We may suspend work for payments overdue by 30+ days\n• Expenses (travel, third-party licenses, cloud costs) are billed at cost with receipts\n• Taxes (GST, etc.) are additional where applicable`
        },
        {
          heading: '7. Changes and Change Orders',
          content: `Scope changes are managed through a formal Change Order process:\n\n• Either party may request changes in writing\n• We provide impact assessment (timeline, cost, risk)\n• Changes require mutual written approval before implementation\n• Emergency fixes may proceed with verbal approval, documented within 48 hours`
        },
        {
          heading: '8. Warranties and Disclaimers',
          content: `• We warrant Services will be performed in a professional, workmanlike manner\n• We warrant Work Product will substantially conform to agreed specifications for 90 days post-delivery\n• WE DISCLAIM ALL OTHER WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT\n• We do not warrant uninterrupted or error-free operation of software\n• Third-party services (cloud, APIs) are subject to their own terms`
        },
        {
          heading: '9. Limitation of Liability',
          content: `• OUR AGGREGATE LIABILITY SHALL NOT EXCEED TOTAL FEES PAID UNDER THE RELEVANT SOW\n• WE ARE NOT LIABLE FOR INDIRECT, INCIDENTAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES\n• THIS LIMITATION APPLIES REGARDLESS OF LEGAL THEORY (CONTRACT, TORT, NEGLIGENCE)\n• EXCEPTIONS: gross negligence, willful misconduct, IP infringement, confidentiality breach, payment obligations`
        },
        {
          heading: '10. Termination',
          content: `• Either party may terminate for material breach with 30 days written cure period\n• Either party may terminate for convenience with 30 days written notice\n• Client pays for all work completed and non-cancellable commitments up to termination date\n• Upon termination: we return/destroy Confidential Information, provide transition assistance (billable), and deliver completed work`
        },
        {
          heading: '11. Force Majeure',
          content: `Neither party is liable for delays/failures due to events beyond reasonable control: natural disasters, pandemics, government actions, infrastructure failures, cyberattacks. Affected party must notify the other promptly and mitigate impact. If force majeure exceeds 60 days, either party may terminate without liability.`
        },
        {
          heading: '12. Governing Law and Dispute Resolution',
          content: `• These Terms are governed by the laws of India\n• Disputes resolved first through good-faith negotiation (30 days)\n• Then mediation in Bangalore under MCPC rules\n• Finally, binding arbitration in Bangalore (English language, single arbitrator)\n• Courts of Bangalore have exclusive jurisdiction for injunctive relief`
        },
        {
          heading: '13. General Provisions',
          content: `• Entire Agreement: These Terms + SOW constitute the entire agreement\n• Severability: Invalid provisions don't affect remaining terms\n• Waiver: Failure to enforce ≠ waiver of rights\n• Assignment: Neither party may assign without consent (except to affiliates/successors)\n• Independent Contractors: We are independent contractors, not employees/agents\n• Notices: Via email to addresses on record; deemed received on send`
        },
        {
          heading: '14. Contact Information',
          content: `${siteConfig.name}\nEmail: ${siteConfig.email}\nLocation: ${siteConfig.location}`
        },
      ]}
    />
  );
}