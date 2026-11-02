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
    question: 'How does your software development process work?',
    answer: 'We follow a structured 5-phase engineering methodology: 01. Discovery & Requirements, 02. Strategy & Experience Design, 03. Development & Integration, 04. Testing & Deployment, and 05. Support & Growth with regular sprint reviews.',
  },
  {
    id: 'faq-9',
    question: 'How much does a custom software project cost?',
    answer: 'Project investment varies depending on technical complexity, scope of features, database architecture, and integrations. We provide clear, itemized milestone-based proposals following our discovery discussion so there are no surprises.',
  },
  {
    id: 'faq-10',
    question: 'Do you provide post-launch maintenance and support?',
    answer: 'Yes. We partner with clients long after launch, offering ongoing technical support, security patches, infrastructure monitoring, and continuous feature evolution as your business grows.',
  },
];
