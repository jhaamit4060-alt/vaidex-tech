import type { CompanyInfo, TeamMember, Testimonial } from '@/types';
import { siteConfig } from '@/config/site';

export const companyInfo: CompanyInfo = {
  name: siteConfig.name,
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  mission: 'Build custom software, CRM systems, and automation tools that cut manual work and give businesses full ownership of their code.',
  vision: 'Be the engineering team growing businesses call when off-the-shelf templates and per-seat SaaS stop fitting.',
  philosophy: 'Software should fit how your team actually works, not force you into someone else\'s template.',
  values: [
    {
      title: 'Clean Code & Architecture',
      description: 'Every repo is typed, reviewed, and structured so another engineer can pick it up months later without guesswork.',
      icon: 'code',
    },
    {
      title: 'Business First',
      description: 'We start with the operational bottleneck and cost math, not the framework we feel like trying this month.',
      icon: 'target',
    },
    {
      title: 'Straight Talk',
      description: 'Clear quotes, realistic timelines, and honest pushback when a feature adds cost without solving the problem.',
      icon: 'eye',
    },
    {
      title: 'Long-Term Ownership',
      description: 'We hand over clean documentation, full Git access, and stick around for maintenance and follow-on releases.',
      icon: 'handshake',
    },
    {
      title: 'Practical Tooling',
      description: 'We keep up with modern stacks, but only adopt a new tool when it genuinely makes systems faster or simpler to run.',
      icon: 'book-open',
    },
    {
      title: 'Built for Production',
      description: 'Validation, permissions, backups, and monitoring are part of the build from week one, not bolted on after launch.',
      icon: 'lightbulb',
    },
  ],
  address: siteConfig.location,
  email: siteConfig.email,
  phone: siteConfig.phone,
  social: [
    { platform: 'LinkedIn', url: siteConfig.socialLinks.linkedin, icon: 'linkedin' },
    { platform: 'Twitter', url: siteConfig.socialLinks.twitter, icon: 'twitter' },
    { platform: 'GitHub', url: siteConfig.socialLinks.github, icon: 'github' },
    { platform: 'Email', url: `mailto:${siteConfig.email}`, icon: 'mail' },
  ],
};

export const teamMembers: TeamMember[] = [
  {
    id: 'founder',
    name: 'Principal Solutions Architect',
    role: 'Founder & Lead Architect',
    bio: 'Leads product strategy, system architecture, and client discovery directly — ensuring every build maps cleanly to revenue and operational ROI.',
    linkedin: siteConfig.socialLinks.linkedin,
  },
  {
    id: 'fullstack-lead',
    name: 'Full-Stack Engineering Lead',
    role: 'SaaS & CRM Systems',
    bio: 'Specializes in multi-tenant Next.js/PostgreSQL architectures, custom CRM engines, RBAC security, and sub-second web performance.',
    linkedin: siteConfig.socialLinks.linkedin,
  },
  {
    id: 'automation-lead',
    name: 'Automation & AI Lead',
    role: 'Workflows, WhatsApp & AI Agents',
    bio: 'Designs RAG support pipelines, official WhatsApp Cloud API flows, payment integrations, and autonomous back-office workflows.',
    linkedin: siteConfig.socialLinks.linkedin,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Dr. Nikhil Sharma',
    role: 'Founder & Chief Dentist',
    company: 'Dental Healthcare Practice',
    content: 'The team understood our need for a trustworthy, fast patient experience. Since launching the new site and online appointment flow, qualified patient enquiries have grown steadily without us spending extra on ads.',
    metric: 'Higher Direct Patient Bookings',
    featured: true,
  },
  {
    id: 'testimonial-2',
    name: 'Priya Krishnan',
    role: 'Director',
    company: "KAS's Laddoo",
    content: 'Taking our traditional sweets brand online required smooth Razorpay checkout and instant customer updates. Their e-commerce store handles festive order spikes effortlessly, and automated WhatsApp confirmations saved hours of manual calls.',
    metric: 'Automated Order & WhatsApp Flow',
    featured: true,
  },
  {
    id: 'testimonial-3',
    name: 'Program Director',
    role: 'Academic Operations',
    company: 'Education Arena',
    content: 'Moving courses, student assessments, and progress tracking onto one custom learning platform transformed our operations. Students get a smooth mobile-friendly classroom and our admin team saves hours every week.',
    metric: 'Unified LMS & Assessment Engine',
    featured: true,
  },
  {
    id: 'testimonial-4',
    name: 'Vikram Singh',
    role: 'General Manager',
    company: 'Sri Ganesh Residency',
    content: 'Direct room enquiries increased noticeably after the new website launch. The mobile-first room showcase loads fast for travelers, and our dependence on high-commission aggregator portals has dropped.',
    metric: 'More Commission-Free Enquiries',
    featured: true,
  },
];

export const developmentApproach = [
  {
    phase: 'Discover',
    title: 'Deep Discovery',
    description: 'We invest time understanding your business, users, constraints, and success criteria before writing a single line of code.',
    activities: ['Stakeholder workshops', 'User research', 'Technical audit', 'Competitive analysis', 'Requirements engineering'],
  },
  {
    phase: 'Design',
    title: 'Architecture & Design',
    description: 'System architecture, data models, API contracts, UI/UX design, and technical specifications — reviewed and approved collaboratively.',
    activities: ['System architecture', 'Database design', 'API specification', 'UI/UX design', 'Technical review'],
  },
  {
    phase: 'Build',
    title: 'Iterative Development',
    description: 'Two-week sprints with working software delivered every cycle. Continuous integration, automated testing, and regular demos.',
    activities: ['Sprint planning', 'Test-driven development', 'Code reviews', 'CI/CD pipeline', 'Sprint demos'],
  },
  {
    phase: 'Validate',
    title: 'Quality Assurance',
    description: 'Comprehensive testing across functionality, performance, security, accessibility, and cross-browser/device compatibility.',
    activities: ['Automated test suites', 'Load testing', 'Security scanning', 'Accessibility audit', 'UAT support'],
  },
  {
    phase: 'Launch',
    title: 'Production Deployment',
    description: 'Zero-downtime deployment with rollback capability, monitoring, alerting, and on-call support during the critical launch window.',
    activities: ['Blue-green deployment', 'Smoke tests', 'Monitoring setup', 'Runbook creation', 'Launch support'],
  },
  {
    phase: 'Evolve',
    title: 'Continuous Partnership',
    description: 'Post-launch support, performance optimization, feature iteration, and strategic technology advisory as your business grows.',
    activities: ['SLA-based support', 'Performance monitoring', 'Feature roadmap', 'Tech debt management', 'Quarterly reviews'],
  },
];

export const technologyExpertise = {
  frontend: ['Next.js 14+', 'React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Three Fiber', 'Storybook'],
  backend: ['Node.js', 'PostgreSQL', 'Prisma ORM', 'tRPC', 'GraphQL', 'REST APIs', 'Redis', 'RabbitMQ'],
  infrastructure: ['Vercel', 'AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'Cloudflare'],
  databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'ClickHouse', 'Vector DBs (Pinecone, Weaviate)'],
  ai: ['OpenAI API', 'Anthropic Claude', 'LangChain', 'LangGraph', 'RAG Pipelines', 'Fine-tuning', 'Embeddings'],
  testing: ['Vitest', 'Playwright', 'Testing Library', 'MSW', 'Lighthouse CI', 'Axe-core'],
  devops: ['GitHub Actions', 'Vercel', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana', 'Sentry'],
};