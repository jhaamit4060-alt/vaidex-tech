import { z } from 'zod';

export const contactFormSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(100, 'Full name is too long'),
  companyName: z.string().min(1, 'Company name is required').max(100, 'Company name is too long'),
  email: z.string().email('Please enter a valid business email address'),
  phone: z.string().min(10, 'Please enter a valid phone number').max(20, 'Phone number is too long'),
  industry: z.string().min(1, 'Please select your industry'),
  service: z.string().min(1, 'Please select a service'),
  budget: z.string().min(1, 'Please select a budget range'),
  description: z.string().min(50, 'Please provide more details about your project (minimum 50 characters)').max(2000, 'Description is too long'),
  preferredSlot: z.string().max(120).optional(),
  website: z.string().max(200).optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const budgetOptions = [
  { value: '25k-75k', label: '₹25,000 – ₹75,000 (Rapid Website / Storefront)' },
  { value: '75k-1.5l', label: '₹75,000 – ₹1,50,000 (Custom CRM / Workflow Automation)' },
  { value: '1.5l-3l', label: '₹1,50,000 – ₹3,00,000 (Full-Stack Web App / SaaS MVP)' },
  { value: '3l-7.5l', label: '₹3,00,000 – ₹7,50,000 (Multi-Tenant SaaS / AI System)' },
  { value: 'above-7.5l', label: '₹7,50,000+ (Dedicated Engineering Partnership)' },
  { value: 'discuss', label: 'Need Scope & Architecture Guidance First' },
] as const;

export const industryOptions = [
  { value: 'healthcare', label: 'Healthcare & Clinics' },
  { value: 'hospitality', label: 'Hospitality & Hotels' },
  { value: 'education', label: 'Education & Coaching' },
  { value: 'retail-ecommerce', label: 'Retail, D2C & B2B Wholesale' },
  { value: 'real-estate', label: 'Real Estate & Property' },
  { value: 'professional-services', label: 'Professional Services & Tech' },
  { value: 'other', label: 'Other Industry' },
] as const;

export const serviceOptions = [
  { value: 'business-automation', label: 'Business Automation, Custom CRM & WhatsApp' },
  { value: 'custom-software', label: 'Custom Software & Multi-Tenant SaaS' },
  { value: 'website-ecommerce', label: 'High-Converting Website & E-commerce' },
  { value: 'ai-solutions', label: 'AI Agents, RAG Support & Document Automation' },
  { value: 'api-development', label: 'API Engineering & System Integrations' },
  { value: 'other', label: 'Multiple Divisions / Not Sure Yet' },
] as const;

const SERVICE_SLUG_TO_OPTION: Record<string, string> = {
  'business-automation': 'business-automation',
  'custom-crm': 'business-automation',
  'lead-management': 'business-automation',
  'workflow-automation': 'business-automation',
  'whatsapp-integration': 'business-automation',
  'custom-software': 'custom-software',
  'web-applications': 'custom-software',
  'saas-development': 'custom-software',
  'website-ecommerce': 'website-ecommerce',
  'corporate-websites': 'website-ecommerce',
  'ecommerce-platforms': 'website-ecommerce',
  'performance-optimization': 'website-ecommerce',
  'ai-solutions': 'ai-solutions',
  'ai-customer-support': 'ai-solutions',
  'ai-agents': 'ai-solutions',
  'document-processing': 'ai-solutions',
  'api-development': 'api-development',
  'other': 'other',
};

export function resolveServiceParam(param?: string | null): string {
  if (!param) return '';
  return SERVICE_SLUG_TO_OPTION[param.toLowerCase()] || '';
}

export function resolveIndustryParam(param?: string | null): string {
  if (!param) return '';
  const match = industryOptions.find(o => o.value === param.toLowerCase());
  return match ? match.value : '';
}

export function resolveBudgetParam(param?: string | null): string {
  if (!param) return '';
  const match = budgetOptions.find(o => o.value === param.toLowerCase());
  return match ? match.value : '';
}

export function validateContactForm(data: unknown) {
  return contactFormSchema.safeParse(data);
}

export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '');
}

export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('91') && cleaned.length === 12) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  return phone;
}