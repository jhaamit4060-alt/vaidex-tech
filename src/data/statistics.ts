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
    value: 13,
    suffix: '+',
    label: 'Production Systems Live',
    description: 'Custom ERPs, CRMs, SaaS platforms, and e-commerce engines in active use.',
    clarification: '100% custom-engineered — zero generic templates.',
  },
  {
    id: 'clients-served',
    value: 11,
    suffix: '+',
    label: 'Brands & Enterprises Served',
    description: 'Ambitious businesses across electronics, healthcare, hospitality, ed-tech, and retail.',
    clarification: 'End-to-end architecture, launch, and SLA support.',
  },
  {
    id: 'products-developed',
    value: 3,
    suffix: '',
    label: 'Flagship Software Products',
    description: 'Leadify CRM, Kyra GST Billing & Inventory ERP, and Mindora built by our team.',
    clarification: 'Reusable core modules accelerate client delivery.',
  },
  {
    id: 'code-ownership',
    value: 100,
    suffix: '%',
    label: 'Client Code & IP Ownership',
    description: 'Full source repository, database control, and zero per-seat SaaS licensing lock-in.',
    clarification: 'Transparent milestone-based delivery from Day 1.',
  },
];
