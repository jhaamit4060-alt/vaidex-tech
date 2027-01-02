import fs from 'node:fs/promises';
import path from 'node:path';
import type {
  BillingDocument,
  BillingDocumentType,
  BillingLineItem,
  BillingStatus,
  DiscountType,
  GstMode,
} from '@/types';
import { getMongoDb, isMongoConfigured, stripMongoId } from '@/lib/mongodb';

export {
  SERVICE_PRICE_CATALOG,
  DEFAULT_COMPLIMENTARY_PERKS,
  DEFAULT_POLICIES,
  calculateBillingTotals,
  formatINR,
  formatINRDecimals,
  getNextDocumentNumber,
  numberToIndianWords,
  type ServiceCatalogPreset,
  type BillingTotals,
} from './billing-utils';
import { getNextDocumentNumber } from './billing-utils';

const BILLING_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'billing-documents.json');
const BILLING_COLLECTION = 'billing_documents';

let billingSeedChecked = false;

async function readBillingFile(): Promise<BillingDocument[]> {
  try {
    const raw = await fs.readFile(BILLING_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeBillingFile(docs: BillingDocument[]): Promise<void> {
  await fs.writeFile(BILLING_FILE_PATH, JSON.stringify(docs, null, 2) + '\n', 'utf-8');
}

async function getBillingCollection() {
  if (!isMongoConfigured()) return null;
  const db = await getMongoDb();
  if (!db) return null;
  const col = db.collection<BillingDocument>(BILLING_COLLECTION);

  if (!billingSeedChecked) {
    billingSeedChecked = true;
    const count = await col.estimatedDocumentCount();
    if (count === 0) {
      const seedDocs = await readBillingFile();
      if (seedDocs.length > 0) {
        await col.insertMany(seedDocs).catch(() => undefined);
      }
    }
  }
  return col;
}

function generateDocumentNumber(type: BillingDocumentType, existing: Pick<BillingDocument, 'documentNumber'>[]): string {
  return getNextDocumentNumber(type, existing);
}

export async function getAllBillingDocuments(): Promise<BillingDocument[]> {
  const col = await getBillingCollection();
  if (col) {
    const docs = await col.find({}).sort({ updatedAt: -1 }).toArray();
    return docs.map(d => stripMongoId<BillingDocument>(d));
  }

  const docs = await readBillingFile();
  return docs.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

export async function getBillingDocumentById(id: string): Promise<BillingDocument | null> {
  const col = await getBillingCollection();
  if (col) {
    const doc = await col.findOne({ id });
    return doc ? stripMongoId<BillingDocument>(doc) : null;
  }

  const docs = await readBillingFile();
  return docs.find(d => d.id === id) || null;
}

export interface CreateBillingDocumentInput {
  documentNumber?: string;
  type: BillingDocumentType;
  status?: BillingStatus;
  issueDate: string;
  validUntil: string;
  clientName: string;
  clientCompany?: string;
  clientEmail?: string;
  clientPhone?: string;
  clientAddress?: string;
  clientGstin?: string;
  placeOfSupply?: string;
  clientRefId?: string;
  projectTitle: string;
  items: BillingLineItem[];
  packageTotalOverride?: number;
  complimentaryPerks?: string[];
  policies?: string[];
  discountType?: DiscountType;
  discountValue?: number;
  gstMode?: GstMode;
  gstRate?: number;
  amountPaid?: number;
  paymentTerms?: string;
  bankDetails?: string;
  notes?: string;
}

export async function createBillingDocument(
  input: CreateBillingDocumentInput
): Promise<BillingDocument> {
  const now = new Date().toISOString();
  const col = await getBillingCollection();

  const existingNumbers = col
    ? await col.find({}, { projection: { documentNumber: 1 } }).toArray()
    : await readBillingFile();

  let docNumber = input.documentNumber?.trim();
  const alreadyExists =
    docNumber &&
    existingNumbers.some(d => d.documentNumber.toUpperCase() === docNumber!.toUpperCase());

  if (!docNumber || alreadyExists) {
    docNumber = generateDocumentNumber(input.type, existingNumbers);
  }

  const newDoc: BillingDocument = {
    id: `bill-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    documentNumber: docNumber,
    type: input.type,
    status: input.status || 'draft',
    issueDate: input.issueDate,
    validUntil: input.validUntil,
    clientName: input.clientName.trim(),
    clientCompany: input.clientCompany?.trim() || undefined,
    clientEmail: input.clientEmail?.trim() || undefined,
    clientPhone: input.clientPhone?.trim() || undefined,
    clientAddress: input.clientAddress?.trim() || undefined,
    clientGstin: input.clientGstin?.trim() || undefined,
    placeOfSupply: input.placeOfSupply?.trim() || undefined,
    clientRefId: input.clientRefId?.trim() || undefined,
    projectTitle: input.projectTitle.trim(),
    items: input.items.map((item, idx) => ({
      id: item.id || `item-${Date.now()}-${idx}`,
      name: item.name.trim(),
      description: item.description?.trim() || undefined,
      hsnSac: item.hsnSac?.trim() || '998314',
      quantity: Math.max(1, Number(item.quantity) || 1),
      unitPrice:
        item.isComplimentary || item.isIncluded ? 0 : Math.max(0, Number(item.unitPrice) || 0),
      isComplimentary: Boolean(item.isComplimentary),
      isIncluded: Boolean(item.isIncluded),
      badge: item.badge?.trim() || undefined,
    })),
    packageTotalOverride:
      input.packageTotalOverride && input.packageTotalOverride > 0
        ? Number(input.packageTotalOverride)
        : undefined,
    complimentaryPerks: (input.complimentaryPerks || []).map(p => p.trim()).filter(Boolean),
    policies: input.policies?.map(p => p.trim()).filter(Boolean),
    discountType: input.discountType || 'flat',
    discountValue: Math.max(0, Number(input.discountValue) || 0),
    gstMode: input.gstMode || 'none',
    gstRate: Math.max(0, Number(input.gstRate) || 0),
    amountPaid: Math.max(0, Number(input.amountPaid) || 0),
    paymentTerms:
      input.paymentTerms?.trim() ||
      '50% advance to initiate project kickoff, 50% upon UAT approval & handover.',
    bankDetails: input.bankDetails?.trim() || undefined,
    notes: input.notes?.trim() || undefined,
    createdAt: now,
    updatedAt: now,
  };

  if (col) {
    await col.insertOne(newDoc);
    return newDoc;
  }

  const docs = await readBillingFile();
  docs.unshift(newDoc);
  await writeBillingFile(docs);
  return newDoc;
}

export async function updateBillingDocument(
  id: string,
  updates: Partial<CreateBillingDocumentInput>
): Promise<BillingDocument | null> {
  const col = await getBillingCollection();
  const existing = col
    ? await col.findOne({ id }).then(d => (d ? stripMongoId<BillingDocument>(d) : null))
    : await readBillingFile().then(docs => docs.find(d => d.id === id) || null);

  if (!existing) return null;

  const updated: BillingDocument = {
    ...existing,
    ...updates,
    documentNumber:
      updates.documentNumber !== undefined
        ? updates.documentNumber.trim() || existing.documentNumber
        : existing.documentNumber,
    clientName: updates.clientName !== undefined ? updates.clientName.trim() : existing.clientName,
    clientCompany:
      updates.clientCompany !== undefined
        ? updates.clientCompany.trim() || undefined
        : existing.clientCompany,
    clientEmail:
      updates.clientEmail !== undefined
        ? updates.clientEmail.trim() || undefined
        : existing.clientEmail,
    clientPhone:
      updates.clientPhone !== undefined
        ? updates.clientPhone.trim() || undefined
        : existing.clientPhone,
    clientAddress:
      updates.clientAddress !== undefined
        ? updates.clientAddress.trim() || undefined
        : existing.clientAddress,
    clientGstin:
      updates.clientGstin !== undefined
        ? updates.clientGstin.trim() || undefined
        : existing.clientGstin,
    placeOfSupply:
      updates.placeOfSupply !== undefined
        ? updates.placeOfSupply.trim() || undefined
        : existing.placeOfSupply,
    clientRefId:
      updates.clientRefId !== undefined
        ? updates.clientRefId.trim() || undefined
        : existing.clientRefId,
    projectTitle:
      updates.projectTitle !== undefined ? updates.projectTitle.trim() : existing.projectTitle,
    items:
      updates.items !== undefined
        ? updates.items.map((item, idx) => ({
            id: item.id || `item-${Date.now()}-${idx}`,
            name: item.name.trim(),
            description: item.description?.trim() || undefined,
            hsnSac: item.hsnSac?.trim() || '998314',
            quantity: Math.max(1, Number(item.quantity) || 1),
            unitPrice:
              item.isComplimentary || item.isIncluded
                ? 0
                : Math.max(0, Number(item.unitPrice) || 0),
            isComplimentary: Boolean(item.isComplimentary),
            isIncluded: Boolean(item.isIncluded),
            badge: item.badge?.trim() || undefined,
          }))
        : existing.items,
    packageTotalOverride:
      updates.packageTotalOverride !== undefined
        ? updates.packageTotalOverride > 0
          ? Number(updates.packageTotalOverride)
          : undefined
        : existing.packageTotalOverride,
    complimentaryPerks:
      updates.complimentaryPerks !== undefined
        ? updates.complimentaryPerks.map(p => p.trim()).filter(Boolean)
        : existing.complimentaryPerks,
    policies:
      updates.policies !== undefined
        ? updates.policies.map(p => p.trim()).filter(Boolean)
        : existing.policies,
    paymentTerms:
      updates.paymentTerms !== undefined ? updates.paymentTerms.trim() : existing.paymentTerms,
    bankDetails:
      updates.bankDetails !== undefined
        ? updates.bankDetails.trim() || undefined
        : existing.bankDetails,
    notes: updates.notes !== undefined ? updates.notes.trim() || undefined : existing.notes,
    updatedAt: new Date().toISOString(),
  };

  if (col) {
    await col.replaceOne({ id }, updated);
    return updated;
  }

  const docs = await readBillingFile();
  const index = docs.findIndex(d => d.id === id);
  if (index === -1) return null;
  docs[index] = updated;
  await writeBillingFile(docs);
  return updated;
}

export async function deleteBillingDocument(id: string): Promise<boolean> {
  const col = await getBillingCollection();
  if (col) {
    const res = await col.deleteOne({ id });
    return res.deletedCount > 0;
  }

  const docs = await readBillingFile();
  const filtered = docs.filter(d => d.id !== id);
  if (filtered.length === docs.length) return false;
  await writeBillingFile(filtered);
  return true;
}

export async function convertQuotationToInvoice(id: string): Promise<BillingDocument | null> {
  const source = await getBillingDocumentById(id);
  if (!source) return null;

  const today = new Date().toISOString().slice(0, 10);
  const dueDate = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  return createBillingDocument({
    type: 'invoice',
    status: 'sent',
    issueDate: today,
    validUntil: dueDate,
    clientName: source.clientName,
    clientCompany: source.clientCompany,
    clientEmail: source.clientEmail,
    clientPhone: source.clientPhone,
    clientAddress: source.clientAddress,
    clientGstin: source.clientGstin,
    projectTitle: source.projectTitle,
    items: source.items,
    complimentaryPerks: source.complimentaryPerks,
    discountType: source.discountType,
    discountValue: source.discountValue,
    gstMode: source.gstMode,
    gstRate: source.gstRate,
    amountPaid: source.amountPaid,
    paymentTerms: source.paymentTerms,
    bankDetails: source.bankDetails,
    notes: source.notes
      ? `${source.notes}\nConverted from Quotation ${source.documentNumber}.`
      : `Converted from Quotation ${source.documentNumber}.`,
  });
}
