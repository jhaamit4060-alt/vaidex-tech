import fs from 'node:fs/promises';
import path from 'node:path';
import type { ContactEnquiry, EnquiryStatus } from '@/types';
import { getMongoDb, isMongoConfigured, stripMongoId } from '@/lib/mongodb';

const ENQUIRIES_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'contact-enquiries.json');
const ENQUIRIES_COLLECTION = 'contact_enquiries';

async function readEnquiriesFile(): Promise<ContactEnquiry[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeEnquiriesFile(enquiries: ContactEnquiry[]): Promise<void> {
  await fs.writeFile(ENQUIRIES_FILE_PATH, JSON.stringify(enquiries, null, 2) + '\n', 'utf-8');
}

async function getEnquiriesCollection() {
  if (!isMongoConfigured()) return null;
  const db = await getMongoDb();
  if (!db) return null;
  return db.collection<ContactEnquiry>(ENQUIRIES_COLLECTION);
}

export async function getAllContactEnquiries(): Promise<ContactEnquiry[]> {
  const col = await getEnquiriesCollection();
  if (col) {
    const docs = await col.find({}).sort({ createdAt: -1 }).toArray();
    return docs.map(d => stripMongoId<ContactEnquiry>(d));
  }

  const list = await readEnquiriesFile();
  return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export interface CreateContactEnquiryInput {
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  industry: string;
  service: string;
  budget: string;
  preferredSlot?: string;
  description: string;
}

export async function createContactEnquiry(
  input: CreateContactEnquiryInput
): Promise<ContactEnquiry> {
  const now = new Date().toISOString();
  const enquiry: ContactEnquiry = {
    id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    fullName: input.fullName.trim(),
    companyName: input.companyName?.trim() || undefined,
    email: input.email.trim(),
    phone: input.phone.trim(),
    industry: input.industry.trim(),
    service: input.service.trim(),
    budget: input.budget.trim(),
    preferredSlot: input.preferredSlot?.trim() || undefined,
    description: input.description.trim(),
    status: 'new',
    createdAt: now,
    updatedAt: now,
  };

  const col = await getEnquiriesCollection();
  if (col) {
    await col.insertOne(enquiry);
    return enquiry;
  }

  const list = await readEnquiriesFile();
  list.unshift(enquiry);
  await writeEnquiriesFile(list);
  return enquiry;
}

export async function updateContactEnquiry(
  id: string,
  updates: { status?: EnquiryStatus; notes?: string }
): Promise<ContactEnquiry | null> {
  const col = await getEnquiriesCollection();
  if (col) {
    const existing = await col.findOne({ id });
    if (!existing) return null;
    const clean = stripMongoId<ContactEnquiry>(existing);
    const updated: ContactEnquiry = {
      ...clean,
      status: updates.status ?? clean.status,
      notes: updates.notes !== undefined ? updates.notes.trim() || undefined : clean.notes,
      updatedAt: new Date().toISOString(),
    };
    await col.replaceOne({ id }, updated);
    return updated;
  }

  const list = await readEnquiriesFile();
  const index = list.findIndex(e => e.id === id);
  if (index === -1) return null;
  const existing = list[index];
  const updated: ContactEnquiry = {
    ...existing,
    status: updates.status ?? existing.status,
    notes: updates.notes !== undefined ? updates.notes.trim() || undefined : existing.notes,
    updatedAt: new Date().toISOString(),
  };
  list[index] = updated;
  await writeEnquiriesFile(list);
  return updated;
}

export async function deleteContactEnquiry(id: string): Promise<boolean> {
  const col = await getEnquiriesCollection();
  if (col) {
    const res = await col.deleteOne({ id });
    return res.deletedCount > 0;
  }

  const list = await readEnquiriesFile();
  const filtered = list.filter(e => e.id !== id);
  if (filtered.length === list.length) return false;
  await writeEnquiriesFile(filtered);
  return true;
}
