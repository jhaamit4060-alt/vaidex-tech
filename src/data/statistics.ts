export interface StatisticItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  description: string;
  clarification?: string;
}

export const companyStatistics: StatisticItem[] = [
  {
    id: 'projects-delivered',
    value: 7,
    suffix: '+',
    label: 'Projects Delivered',
    description: 'Active client solutions and proprietary software platforms deployed.',
    clarification: 'Verified across web applications, SaaS, and e-commerce.',
  },
  {
    id: 'clients-served',
    value: 12,
    suffix: '+',
    label: 'Clients & Brands Served',
    description: 'Growing businesses across healthcare, hospitality, education, and retail.',
    clarification: 'Delivering end-to-end digital solutions.',
  },
  {
    id: 'products-developed',
    value: 2,
    suffix: '',
    label: 'Proprietary Products',
    description: 'Leadify CRM & Mindora wellness platform engineered in-house.',
    clarification: 'Built with scalable modern architecture.',
  },
  {
    id: 'engineering-experience',
    value: 10,
    suffix: '+',
    label: 'Years Leadership Experience',
    description: 'Combined software architecture and product engineering expertise.',
    clarification: 'Professional leadership and full-stack development experience.',
  },
];
