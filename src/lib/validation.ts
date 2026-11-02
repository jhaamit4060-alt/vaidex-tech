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
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const budgetOptions = [
  { value: 'below-10k', label: 'Below ₹10,000' },
  { value: '10k-25k', label: '₹10,000 – ₹25,000' },
  { value: '25k-50k', label: '₹25,000 – ₹50,000' },
  { value: '50k-100k', label: '₹50,000 – ₹1,00,000' },
  { value: '100k-300k', label: '₹1,00,000 – ₹3,00,000' },
  { value: 'above-300k', label: 'Above ₹3,00,000' },
] as const;

export const industryOptions = [
  { value: 'healthcare', label: 'Healthcare & Clinics' },
  { value: 'hospitality', label: 'Hospitality & Hotels' },
  { value: 'education', label: 'Education & Coaching' },
  { value: 'retail-ecommerce', label: 'Retail & E-commerce' },
  { value: 'real-estate', label: 'Real Estate' },
  { value: 'professional-services', label: 'Professional Services' },
  { value: 'other', label: 'Other' },
] as const;

export const serviceOptions = [
  { value: 'business-automation', label: 'Business Automation & CRM' },
  { value: 'custom-software', label: 'Custom Software & SaaS Development' },
  { value: 'website-ecommerce', label: 'Website & E-commerce Solutions' },
  { value: 'ai-solutions', label: 'AI-Powered Business Solutions' },
  { value: 'api-development', label: 'API Development & Integration' },
  { value: 'other', label: 'Other' },
] as const;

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