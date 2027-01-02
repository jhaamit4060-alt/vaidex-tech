import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { createBillingDocument, getAllBillingDocuments } from '@/lib/billing';

const lineItemSchema = z.object({
  id: z.string().optional().default(''),
  name: z.string().min(1, 'Item name is required').max(200),
  description: z.string().max(600).optional(),
  hsnSac: z.string().max(20).optional(),
  quantity: z.number().min(1, 'Quantity must be at least 1').max(10000),
  unitPrice: z.number().min(0, 'Unit price cannot be negative').max(100000000),
  isComplimentary: z.boolean().optional(),
  isIncluded: z.boolean().optional(),
  badge: z.string().max(60).optional(),
});

const billingSchema = z.object({
  documentNumber: z.string().max(60).optional(),
  type: z.enum(['quotation', 'proforma', 'invoice']),
  status: z.enum(['draft', 'sent', 'approved', 'paid', 'overdue']).optional(),
  issueDate: z.string().min(4, 'Issue date is required'),
  validUntil: z.string().min(4, 'Valid until / due date is required'),
  clientName: z.string().min(2, 'Client name is required').max(160),
  clientCompany: z.string().max(160).optional(),
  clientEmail: z.string().max(160).optional(),
  clientPhone: z.string().max(40).optional(),
  clientAddress: z.string().max(400).optional(),
  clientGstin: z.string().max(30).optional(),
  placeOfSupply: z.string().max(400).optional(),
  clientRefId: z.string().max(80).optional(),
  projectTitle: z.string().min(2, 'Project title is required').max(200),
  items: z.array(lineItemSchema).min(1, 'Add at least one line item'),
  packageTotalOverride: z.number().min(0).max(100000000).optional(),
  complimentaryPerks: z.array(z.string().max(200)).optional(),
  policies: z.array(z.string().max(400)).optional(),
  discountType: z.enum(['flat', 'percent']).optional(),
  discountValue: z.number().min(0).max(100000000).optional(),
  gstMode: z.enum(['none', 'cgst_sgst', 'igst']).optional(),
  gstRate: z.number().min(0).max(28).optional(),
  amountPaid: z.number().min(0).max(100000000).optional(),
  paymentTerms: z.string().max(1000).optional(),
  bankDetails: z.string().max(1000).optional(),
  notes: z.string().max(1500).optional(),
});

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const documents = await getAllBillingDocuments();
  return NextResponse.json({ documents });
}

export async function POST(request: NextRequest) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = billingSchema.safeParse(body);
    if (!parsed.success) {
      const firstError = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
      return NextResponse.json(
        {
          message: firstError || 'Validation failed',
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const document = await createBillingDocument(parsed.data);
    return NextResponse.json({ document }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to create document' },
      { status: 500 }
    );
  }
}
