import type { CompanyInfo, CompanyValue, SocialLink, TeamMember, Testimonial } from '@/types';

export const companyInfo: CompanyInfo = {
  name: 'TechVantage Solutions',
  tagline: 'Technology That Moves Your Business Forward.',
  description: 'We design and build intelligent software, business automation systems and digital experiences that help ambitious businesses simplify operations and accelerate growth.',
  mission: 'To empower businesses with technology that simplifies complexity, automates the mundane, and amplifies human potential — enabling our clients to focus on what they do best.',
  vision: 'To be the most trusted technology partner for growing businesses worldwide, known for engineering excellence, business impact, and long-term partnership.',
  philosophy: 'We believe technology should simplify business, not complicate it.',
  values: [
    {
      title: 'Engineering Excellence',
      description: 'We hold ourselves to the highest standards of code quality, architecture, and craftsmanship. Every line of code is reviewed, tested, and built to last.',
      icon: 'code',
    },
    {
      title: 'Business First',
      description: 'Technology serves business outcomes. We start with your goals, not our tools. Every decision is measured by the value it creates for your organization.',
      icon: 'target',
    },
    {
      title: 'Radical Transparency',
      description: 'No hidden costs, no vague timelines, no technical jargon as a shield. Honest communication, realistic expectations, and shared accountability.',
      icon: 'eye',
    },
    {
      title: 'Long-Term Partnership',
      description: 'We\'re not a vendor — we\'re a partner. We stay invested in your success long after launch, evolving your systems as your business grows.',
      icon: 'handshake',
    },
    {
      title: 'Continuous Learning',
      description: 'Technology moves fast. We invest deeply in staying current — not chasing trends, but understanding what genuinely creates value for our clients.',
      icon: 'book-open',
    },
    {
      title: 'Pragmatic Innovation',
      description: 'We adopt new technologies when they solve real problems better than existing approaches. Innovation with purpose, not innovation for its own sake.',
      icon: 'lightbulb',
    },
  ],
  address: 'Bangalore, Karnataka, India',
  email: 'hello@techvantage.io',
  phone: '+91 80 1234 5678',
  social: [
    { platform: 'LinkedIn', url: 'https://linkedin.com/company/techvantage', icon: 'linkedin' },
    { platform: 'Twitter', url: 'https://twitter.com/techvantage', icon: 'twitter' },
    { platform: 'GitHub', url: 'https://github.com/techvantage', icon: 'github' },
    { platform: 'Email', url: 'mailto:hello@techvantage.io', icon: 'mail' },
  ],
};

export const teamMembers: TeamMember[] = [
  {
    id: 'founder',
    name: 'Founder & CEO',
    role: 'Founder & CEO',
    bio: '15+ years building software products and leading engineering teams at scale. Previously founded and exited a SaaS company. Passionate about building technology that creates measurable business value.',
    linkedin: 'https://linkedin.com',
  },
  {
    id: 'cto',
    name: 'Chief Technology Officer',
    role: 'Chief Technology Officer',
    bio: 'Former principal engineer at a global tech company. Expert in distributed systems, cloud architecture, and developer experience. Leads our technical standards and innovation.',
    linkedin: 'https://linkedin.com',
  },
  {
    id: 'vp-engineering',
    name: 'VP Engineering',
    role: 'VP Engineering',
    bio: 'Built and scaled engineering organizations from 5 to 100+. Advocate for clean architecture, developer productivity, and inclusive engineering culture.',
    linkedin: 'https://linkedin.com',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Dr. Nikhil Sharma',
    role: 'Founder',
    company: 'Dental Healthcare Practice',
    content: 'The team understood our need for a professional, trustworthy online presence. They delivered a website that not only looks great but has genuinely increased patient enquiries. The booking system integration was seamless.',
    featured: true,
  },
  {
    id: 'testimonial-2',
    name: 'Priya Krishnan',
    role: 'Director',
    company: "KAS's Laddoo",
    content: 'Taking our traditional sweets business online was a big step. The e-commerce platform they built handles our seasonal peaks beautifully, and the WhatsApp order confirmations are a hit with our customers.',
    featured: true,
  },
  {
    id: 'testimonial-3',
    name: 'Anita Reddy',
    role: 'Principal',
    company: 'Akshvik Tiny Trends',
    content: 'The student management platform has transformed how we operate. From batch scheduling to fee collection to parent communication — everything is in one place. Our admin team saves hours every week.',
    featured: true,
  },
  {
    id: 'testimonial-4',
    name: 'Vikram Singh',
    role: 'General Manager',
    company: 'Sri Ganesh Residency',
    content: 'Direct bookings increased significantly after the new website launch. The design captures our property\'s character perfectly, and the enquiry-to-booking conversion has improved measurably.',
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