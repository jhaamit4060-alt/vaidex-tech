export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What services does your company provide?',
    answer: 'We specialize in four key technology areas: Business Automation & Custom CRM development, Custom Software & SaaS Engineering, High-Performance Website & E-commerce Solutions, and AI-Powered Business Applications designed to streamline operations and enhance productivity.',
  },
  {
    id: 'faq-2',
    question: 'Do you develop custom CRM software?',
    answer: 'Yes. We build custom CRM platforms tailored specifically to how your team captures leads, tracks sales pipelines, manages client communication, and automates follow-ups. We also developed Leadify CRM, our proprietary lead management system.',
  },
  {
    id: 'faq-3',
    question: 'Can you automate our existing business workflows?',
    answer: 'Absolutely. We analyze repetitive administrative tasks—such as customer onboarding, inquiry routing, invoice generation, inventory sync, and booking management—and connect your tools into seamless, automated operational pipelines.',
  },
  {
    id: 'faq-4',
    question: 'Do you provide WhatsApp Business integration?',
    answer: 'Yes. We integrate WhatsApp Business Cloud API for automated order confirmations, inquiry responses, appointment reminders, and interactive customer service workflows that keep your clients engaged instantly.',
  },
  {
    id: 'faq-5',
    question: 'Can you develop a custom SaaS product from concept to launch?',
    answer: 'Yes. We architect, build, and deploy full-stack SaaS platforms featuring secure multi-tenant architecture, role-based access control, billing/subscription gateways, dashboard analytics, and scalable cloud infrastructure.',
  },
  {
    id: 'faq-6',
    question: 'Do you work with small and medium businesses?',
    answer: 'Yes. A large share of our work is dedicated to ambitious small and medium enterprises, growing clinics, hotels, education institutes, and retail brands that require modern technology to compete with enterprise players.',
  },
  {
    id: 'faq-7',
    question: 'Can you integrate third-party APIs and existing software?',
    answer: 'Yes. We frequently connect legacy databases, accounting tools, payment gateways (like Razorpay and Stripe), communication channels, and external APIs into cohesive, unified digital ecosystems.',
  },
  {
    id: 'faq-8',
    question: 'Why build custom software or CRM with you instead of using Zoho, HubSpot, or WordPress templates?',
    answer: 'Off-the-shelf CRMs charge recurring per-user fees that compound every year while forcing your staff into generic workflows. WordPress templates slow down and break under custom logic. With VaidexTech, we tailor the software 100% around your process, eliminate per-seat SaaS taxes forever, and hand over full source-code ownership.',
  },
  {
    id: 'faq-9',
    question: 'Who owns the source code, database, and intellectual property?',
    answer: 'You do — 100%. Unlike SaaS vendors or agencies that hold code hostage behind retainers, you get Day-1 GitHub repository visibility, cloud database ownership, and full IP transfer upon milestone completion.',
  },
  {
    id: 'faq-10',
    question: 'How much does a project cost, and what post-launch warranty is included?',
    answer: 'We keep pricing genuinely startup-friendly: clean business websites start at just ₹4,999, online storefronts with Razorpay & WhatsApp alerts start at ₹14,999, custom Leadify CRM & WhatsApp automation start at ₹14,999–₹24,999, AI support bots start at ₹14,999, and custom GST ERPs or SaaS MVPs are scoped flexibly to fit your budget in easy milestones. Every project includes full code ownership, a 90-day bug-free warranty, and optional care plans starting at ₹1,499/month.',
  },
];
