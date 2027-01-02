export interface PricingServiceItem {
  id: string;
  name: string;
  division: string;
  priceRangeINR: string;
  timeline: string;
  idealFor: string;
  highlights: string[];
}

export interface RetainerPlan {
  id: string;
  name: string;
  priceINR: string;
  billingCycle: string;
  description: string;
  includes: string[];
}

export const serviceRateCard: PricingServiceItem[] = [
  // Website & E-commerce
  {
    id: 'starter-website',
    name: 'Starter Business Website',
    division: 'Website & E-commerce',
    priceRangeINR: 'Starts at ₹4,999 (₹4,999 – ₹11,999)',
    timeline: '3–7 Days',
    idealFor: 'Shops, Clinics, Hotels, Consultants & Early Startups',
    highlights: [
      'Clean, fast mobile-first design (no slow template bloat)',
      'Direct WhatsApp & call enquiry button built-in',
      'Google-friendly local SEO & fast loading speed',
      '100% website & code ownership included',
    ],
  },
  {
    id: 'ecommerce-storefront',
    name: 'Online Store & E-commerce Website',
    division: 'Website & E-commerce',
    priceRangeINR: 'Starts at ₹14,999 (₹14,999 – ₹34,999)',
    timeline: '1–3 Weeks',
    idealFor: 'D2C Brands, Jewellery, Food, Apparel & Wholesale',
    highlights: [
      'Product catalog, cart & Razorpay/UPI checkout',
      'Automated WhatsApp order confirmations',
      'Easy admin panel for products, orders & offers',
      'Zero monthly Shopify commission fees',
    ],
  },
  {
    id: 'speed-seo-overhaul',
    name: 'Website Redesign, Speed & SEO Boost',
    division: 'Website & E-commerce',
    priceRangeINR: 'Starts at ₹3,999',
    timeline: '3–5 Days',
    idealFor: 'Existing slow websites needing more leads',
    highlights: [
      'Faster mobile loading & Core Web Vitals fixes',
      'Local SEO & Google Search setup',
      'WhatsApp lead funnel integration',
    ],
  },

  // Business Automation & CRM
  {
    id: 'whatsapp-automation',
    name: 'WhatsApp Business Automation & Bot',
    division: 'Business Automation & CRM',
    priceRangeINR: 'Starts at ₹9,999 (₹9,999 – ₹24,999)',
    timeline: '5–10 Days',
    idealFor: 'High-enquiry businesses & D2C brands',
    highlights: [
      'Instant auto-replies, booking & order alerts',
      'Lead qualification flow & Google Sheets / CRM sync',
      'Official WhatsApp Business Cloud API support',
    ],
  },
  {
    id: 'leadify-crm-deploy',
    name: 'Leadify CRM (Custom Team Setup)',
    division: 'Business Automation & CRM',
    priceRangeINR: 'Starts at ₹14,999 (₹14,999 – ₹39,999)',
    timeline: '1–3 Weeks',
    idealFor: 'Sales Teams, Coaching Institutes, Real Estate & Agencies',
    highlights: [
      'Visual lead pipeline, follow-up reminders & reports',
      'Website, Ads & WhatsApp lead capture',
      'Unlimited staff accounts — ₹0 per-user monthly fee',
      'Full ownership of your data and code',
    ],
  },
  {
    id: 'custom-erp-crm',
    name: 'GST Billing & Inventory ERP (Like Kyra ERP)',
    division: 'Business Automation & CRM',
    priceRangeINR: 'Starts at ₹34,999 (₹34,999 – ₹85,000)',
    timeline: '3–6 Weeks',
    idealFor: 'Distributors, Electronics/Wholesale & Growing SMEs',
    highlights: [
      'Dual-mode GST invoicing (CGST/SGST & IGST) + UPI QR PDFs',
      'Live stock tracking & customer payment ledger',
      'Profit & Loss, GST reports & staff role permissions',
      'Tailored to your exact billing workflow',
    ],
  },

  // Custom Software & SaaS
  {
    id: 'startup-mvp',
    name: 'Custom Web App / Startup MVP',
    division: 'Custom Software & SaaS',
    priceRangeINR: 'Starts at ₹39,999 (Flexible Phases)',
    timeline: '3–6 Weeks',
    idealFor: 'Founders & Businesses Building Custom Portals',
    highlights: [
      'Modern Next.js + Database + Admin Dashboard',
      'Login, role-based access & payment integration',
      'Phase-wise delivery so you stay within budget',
    ],
  },
  {
    id: 'saas-platform',
    name: 'Full Multi-Tenant SaaS Product',
    division: 'Custom Software & SaaS',
    priceRangeINR: 'Custom Milestone Quote (Budget-Aligned)',
    timeline: '6–10 Weeks',
    idealFor: 'Scaling Startups & Vertical SaaS Founders',
    highlights: [
      'Multi-tenant workspaces & subscription billing',
      'Public APIs, webhooks & cloud deployment',
      '100% IP transfer & Day-1 GitHub access',
    ],
  },

  // AI Solutions
  {
    id: 'ai-support-bot',
    name: 'AI Customer Support & WhatsApp Bot',
    division: 'AI-Powered Solutions',
    priceRangeINR: 'Starts at ₹14,999 (₹14,999 – ₹34,999)',
    timeline: '1–2 Weeks',
    idealFor: 'D2C, Clinics, Institutes & Service Businesses',
    highlights: [
      'Trained on your services, pricing & FAQs',
      'Answers customer queries 24/7 on Website & WhatsApp',
      'Smooth handoff to your human team anytime',
    ],
  },
  {
    id: 'ai-agents-doc-ai',
    name: 'AI Workflow & Document Automation',
    division: 'AI-Powered Solutions',
    priceRangeINR: 'Starts at ₹29,999 (Custom Scope)',
    timeline: '2–4 Weeks',
    idealFor: 'Operations, Finance & High-Volume Teams',
    highlights: [
      'Auto-extract data from invoices, PDFs & forms',
      'Automate repetitive back-office tasks',
      'Direct sync into your CRM, ERP or spreadsheet',
    ],
  },
];

export const retainerPlans: RetainerPlan[] = [
  {
    id: 'essential-care',
    name: 'Essential Care & Support (AMC)',
    priceINR: '₹1,499',
    billingCycle: '/ month',
    description: 'Worry-free hosting monitoring, backups & monthly content tweaks.',
    includes: [
      'Uptime monitoring & automated backups',
      'Security updates & SSL management',
      'Quick text, offer & image updates on WhatsApp',
    ],
  },
  {
    id: 'growth-retainer',
    name: 'Growth Partner Plan',
    priceINR: '₹9,999 – ₹19,999',
    billingCycle: '/ month',
    description: 'Ongoing new features, SEO improvements & priority support.',
    includes: [
      'Monthly feature upgrades & new landing pages',
      'Conversion & speed optimization',
      'Priority direct WhatsApp engineering support',
    ],
  },
  {
    id: 'dedicated-squad',
    name: 'Dedicated Startup Team',
    priceINR: 'Custom Monthly Plan',
    billingCycle: '/ month',
    description: 'Flexible dedicated engineering capacity for fast-moving startups.',
    includes: [
      'Weekly sprint demos & roadmap execution',
      'Full-stack + AI + DevOps coverage',
      'Direct founder-level architecture guidance',
    ],
  },
];

export const commercialTerms = {
  currency: 'INR (₹)',
  taxNote: 'Flexible milestone billing — zero hidden fees.',
  paymentMilestones: [
    '40% — Project Kickoff & Design Approval',
    '30% — Working Demo / Staging Preview',
    '30% — Final Launch & 100% Code Handover',
  ],
  guarantees: [
    'Day-1 GitHub Repository Visibility',
    'NDA & 100% Intellectual Property Transfer',
    'Budget-Friendly Phase-Wise Quotes',
    '90-Day Post-Launch Free Bug-Fix Warranty',
  ],
} as const;
