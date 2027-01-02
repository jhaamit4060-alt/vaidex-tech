import type { BillingDocumentType, BillingLineItem, DiscountType, GstMode } from '@/types';

export function getNextDocumentNumber(
  type: BillingDocumentType,
  existing: Array<{ documentNumber: string; type?: BillingDocumentType }>
): string {
  const year = new Date().getFullYear();
  const prefix =
    type === 'quotation'
      ? `VT-QT-${year}-`
      : type === 'proforma'
        ? `VT-PI-${year}-`
        : `VT-INV-${year}-`;

  const existingSet = new Set(existing.map(d => d.documentNumber.trim().toUpperCase()));

  let maxSeq = 0;
  for (const doc of existing) {
    const num = doc.documentNumber.trim();
    if (num.toUpperCase().startsWith(prefix.toUpperCase())) {
      const seq = Number.parseInt(num.slice(prefix.length), 10);
      if (Number.isFinite(seq) && seq > maxSeq) {
        maxSeq = seq;
      }
    }
  }

  let nextSeq = maxSeq + 1;
  let candidate = `${prefix}${String(nextSeq).padStart(3, '0')}`;
  while (existingSet.has(candidate.toUpperCase())) {
    nextSeq++;
    candidate = `${prefix}${String(nextSeq).padStart(3, '0')}`;
  }
  return candidate;
}

export interface ServiceCatalogPreset {
  id: string;
  category: string;
  name: string;
  description: string;
  hsnSac: string;
  unitPrice: number;
  isComplimentary?: boolean;
  badge?: string;
  includesFreeDomain?: boolean;
}

export const SERVICE_PRICE_CATALOG: ServiceCatalogPreset[] = [
  {
    id: 'starter-website',
    category: 'Website',
    name: 'Business Website (Mobile-First Next.js)',
    description:
      'Custom responsive business website with WhatsApp enquiry button, local SEO, SSL & 1-Year Free Domain (.com / .in) provided by VaidexTech.',
    hsnSac: '998314',
    unitPrice: 4999,
    badge: '1-Yr Free Domain',
    includesFreeDomain: true,
  },
  {
    id: 'ecommerce-store',
    category: 'Website',
    name: 'E-commerce Online Storefront',
    description:
      'Complete online store with product catalog, cart, Razorpay/UPI checkout, admin panel, SEO & 1-Year Free Domain (.com / .in) included.',
    hsnSac: '998314',
    unitPrice: 14999,
    badge: '1-Yr Free Domain',
    includesFreeDomain: true,
  },
  {
    id: 'free-domain-1yr',
    category: 'Complimentary',
    name: '1-Year Custom Domain Registration (.com / .in)',
    description:
      'Complimentary 1-year domain registration & DNS setup provided free by VaidexTech with website projects.',
    hsnSac: '998315',
    unitPrice: 0,
    isComplimentary: true,
    badge: 'FREE • 1 Year',
  },
  {
    id: 'custom-crm',
    category: 'CRM & ERP',
    name: 'Custom CRM / Leadify CRM Setup',
    description:
      'Lead pipelines, follow-up reminders, staff dashboards, role-based access & unlimited users with ₹0 per-user monthly fee.',
    hsnSac: '998314',
    unitPrice: 14999,
    badge: '₹0/User Fee',
  },
  {
    id: 'whatsapp-automation',
    category: 'Automation',
    name: 'WhatsApp Business Cloud API Automation',
    description:
      'Automated lead capture, instant replies, booking confirmations, order notifications & CRM sync on official WhatsApp Cloud API.',
    hsnSac: '998313',
    unitPrice: 9999,
  },
  {
    id: 'gst-billing-erp',
    category: 'CRM & ERP',
    name: 'GST Billing, Inventory & Ledger ERP',
    description:
      'GST-ready invoicing, stock management, customer receivables ledger, PDF export & business reporting dashboard.',
    hsnSac: '998314',
    unitPrice: 19999,
  },
  {
    id: 'ai-support-agent',
    category: 'AI Solutions',
    name: '24/7 AI Customer Support & Lead Agent',
    description:
      'Custom-trained AI assistant for Web & WhatsApp answering product/pricing FAQs, qualifying leads & booking calls automatically.',
    hsnSac: '998314',
    unitPrice: 14999,
  },
  {
    id: 'custom-saas-mvp',
    category: 'SaaS & Apps',
    name: 'Custom Web App / SaaS MVP Build',
    description:
      'Full-stack Next.js + TypeScript + PostgreSQL web application with authentication, payments, admin studio & Day-1 GitHub repo ownership.',
    hsnSac: '998314',
    unitPrice: 29999,
    badge: '100% IP',
  },
  {
    id: 'annual-sla',
    category: 'Support',
    name: 'Annual Maintenance, Backups & Priority SLA',
    description:
      '12 months of uptime monitoring, security patches, automated backups & priority feature/content updates.',
    hsnSac: '998313',
    unitPrice: 4999,
  },
];

export const DEFAULT_POLICIES: string[] = [
  'Payment Schedule: 50% advance before project kickoff, and the remaining 50% after UAT (staging approval) & strictly before production go-live and source code/domain handover.',
  'All services are governed by the scope & milestones agreed between the parties; additional features outside scope are quoted separately.',
  'Complimentary 1-Year Free Domain (.com / .in) is provided by VaidexTech; renewal from Year 2 is at standard registrar rates.',
  '100% intellectual property & source code ownership transfer occurs upon full receipt of the final 50% payment.',
  '90-day post-launch bug-free warranty is included from the date of production go-live.',
  'Jurisdiction: Disputes, if any, shall be subject to the laws of India.',
];

export const DEFAULT_COMPLIMENTARY_PERKS: string[] = [
  '1-Year Free Domain (.com / .in) provided by VaidexTech',
  'Free SSL Certificate (HTTPS) & Deployment Setup',
  '90-Day Post-Launch Bug-Free Warranty',
  '100% Source Code & Ownership Transfer (Zero Per-User SaaS Fees)',
];

export interface BillingTotals {
  subtotal: number;
  discountAmount: number;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  gstAmount: number;
  grandTotal: number;
  amountPaid: number;
  balanceDue: number;
}

export function calculateBillingTotals(input: {
  items: BillingLineItem[];
  packageTotalOverride?: number;
  discountType: DiscountType;
  discountValue: number;
  gstMode: GstMode;
  gstRate: number;
  amountPaid?: number;
}): BillingTotals {
  const itemsSubtotal = input.items.reduce((sum, item) => {
    if (item.isComplimentary || item.isIncluded) return sum;
    const qty = Number.isFinite(item.quantity) ? Math.max(0, item.quantity) : 0;
    const price = Number.isFinite(item.unitPrice) ? Math.max(0, item.unitPrice) : 0;
    return sum + qty * price;
  }, 0);

  const overrideVal = Number(input.packageTotalOverride || 0);
  const subtotal = overrideVal > 0 ? overrideVal : itemsSubtotal;

  const rawDiscount = Number.isFinite(input.discountValue) ? Math.max(0, input.discountValue) : 0;
  const discountAmount =
    input.discountType === 'percent'
      ? Math.min(subtotal, Math.round((subtotal * Math.min(rawDiscount, 100)) / 100))
      : Math.min(subtotal, rawDiscount);

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const rate = Number.isFinite(input.gstRate) ? Math.max(0, input.gstRate) : 0;

  let cgst = 0;
  let sgst = 0;
  let igst = 0;

  if (input.gstMode === 'cgst_sgst' && rate > 0) {
    cgst = Math.round((taxableAmount * (rate / 2)) / 100);
    sgst = Math.round((taxableAmount * (rate / 2)) / 100);
  } else if (input.gstMode === 'igst' && rate > 0) {
    igst = Math.round((taxableAmount * rate) / 100);
  }

  const gstAmount = cgst + sgst + igst;
  const grandTotal = Math.round(taxableAmount + gstAmount);
  const amountPaid = Number.isFinite(input.amountPaid ?? 0)
    ? Math.max(0, Math.min(grandTotal, input.amountPaid ?? 0))
    : 0;
  const balanceDue = Math.max(0, grandTotal - amountPaid);

  return {
    subtotal,
    discountAmount,
    taxableAmount,
    cgst,
    sgst,
    igst,
    gstAmount,
    grandTotal,
    amountPaid,
    balanceDue,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount || 0));
}

export function formatINRDecimals(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount || 0);
}

export function numberToIndianWords(amount: number): string {
  const num = Math.round(Math.abs(amount || 0));
  if (num === 0) return 'Rupees Zero Only';

  const ones = [
    '',
    'One',
    'Two',
    'Three',
    'Four',
    'Five',
    'Six',
    'Seven',
    'Eight',
    'Nine',
    'Ten',
    'Eleven',
    'Twelve',
    'Thirteen',
    'Fourteen',
    'Fifteen',
    'Sixteen',
    'Seventeen',
    'Eighteen',
    'Nineteen',
  ];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const twoDigits = (n: number): string => {
    if (n < 20) return ones[n];
    return `${tens[Math.floor(n / 10)]}${n % 10 ? ' ' + ones[n % 10] : ''}`;
  };

  const parts: string[] = [];
  const crore = Math.floor(num / 10000000);
  const lakh = Math.floor((num % 10000000) / 100000);
  const thousand = Math.floor((num % 100000) / 1000);
  const hundred = Math.floor((num % 1000) / 100);
  const remainder = num % 100;

  if (crore) parts.push(`${twoDigits(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (hundred) parts.push(`${ones[hundred]} Hundred`);
  if (remainder) parts.push(twoDigits(remainder));

  return `Rupees ${parts.join(' ')} Only`;
}
