import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import {
  convertQuotationToInvoice,
  deleteBillingDocument,
  getBillingDocumentById,
  updateBillingDocument,
} from '@/lib/billing';

const lineItemSchema = z.object({
  id: z.string().optional().default(''),
  name: z.string().min(1).max(200),
  description: z.string().max(600).optional(),
  hsnSac: z.string().max(20).optional(),
  quantity: z.number().min(1).max(10000),
  unitPrice: z.number().min(0).max(100000000),
  isComplimentary: z.boolean().optional(),
  isIncluded: z.boolean().optional(),
  badge: z.string().max(60).optional(),
});

const updateBillingSchema = z.object({
  documentNumber: z.string().max(60).optional(),
  type: z.enum(['quotation', 'proforma', 'invoice']).optional(),
  status: z.enum(['draft', 'sent', 'approved', 'paid', 'overdue']).optional(),
  issueDate: z.string().min(4).optional(),
  validUntil: z.string().min(4).optional(),
  clientName: z.string().min(2).max(160).optional(),
  clientCompany: z.string().max(160).optional(),
  clientEmail: z.string().max(160).optional(),
  clientPhone: z.string().max(40).optional(),
  clientAddress: z.string().max(400).optional(),
  clientGstin: z.string().max(30).optional(),
  placeOfSupply: z.string().max(400).optional(),
  clientRefId: z.string().max(80).optional(),
  projectTitle: z.string().min(2).max(200).optional(),
  items: z.array(lineItemSchema).min(1).optional(),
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

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const document = await getBillingDocumentById(id);
  if (!document) {
    return NextResponse.json({ message: 'Document not found' }, { status: 404 });
  }
  return NextResponse.json({ document });
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = updateBillingSchema.safeParse(body);
    if (!parsed.success) {
      const firstError = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
      return NextResponse.json(
        { message: firstError || 'Validation failed' },
        { status: 400 }
      );
    }

    const updated = await updateBillingDocument(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ message: 'Document not found' }, { status: 404 });
    }
    return NextResponse.json({ document: updated });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to update document' },
      { status: 500 }
    );
  }
}

export async function POST(_request: NextRequest, context: RouteContext) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const converted = await convertQuotationToInvoice(id);
  if (!converted) {
    return NextResponse.json({ message: 'Quotation not found' }, { status: 404 });
  }
  return NextResponse.json({ document: converted }, { status: 201 });
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const deleted = await deleteBillingDocument(id);
  if (!deleted) {
    return NextResponse.json({ message: 'Document not found' }, { status: 404 });
  }
  return NextResponse.json({ deleted: true });
}
