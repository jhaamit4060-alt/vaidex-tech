import fs from 'node:fs/promises';
import path from 'node:path';
import type { BusinessProfile } from '@/types';
import { siteConfig } from '@/config/site';
import { getMongoDb, isMongoConfigured, stripMongoId } from '@/lib/mongodb';

const PROFILE_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'business-profile.json');
const SETTINGS_COLLECTION = 'business_settings';
const PROFILE_DOC_ID = 'primary_business_profile';

export function getDefaultBusinessProfile(): BusinessProfile {
  return {
    companyName: siteConfig.name,
    tagline: 'Custom Software, CRM & AI Automation Studio',
    email: siteConfig.email,
    phone: siteConfig.phone,
    website: siteConfig.url,
    address: siteConfig.registeredOffice,
    gstin: '',
    pan: '',
    bankAccountName: siteConfig.name,
    bankName: '',
    bankAccountNumber: '',
    bankIfsc: '',
    upiId: '',
    signatoryName: 'Authorized Signatory',
    signatoryTitle: `For ${siteConfig.name}`,
    defaultPaymentTerms:
      '50% advance before starting the project, and 50% after UAT approval & before live deployment on production. Domain renewal after Year 1 is at standard registrar rates.',
    defaultNotes:
      'Thank you for choosing VaidexTech. 100% source code & ownership transferred upon final payment.',
    updatedAt: new Date().toISOString(),
  };
}

async function readProfileFile(): Promise<BusinessProfile | null> {
  try {
    const raw = await fs.readFile(PROFILE_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as BusinessProfile) : null;
  } catch {
    return null;
  }
}

async function writeProfileFile(profile: BusinessProfile): Promise<void> {
  await fs.writeFile(PROFILE_FILE_PATH, JSON.stringify(profile, null, 2) + '\n', 'utf-8');
}

export async function getBusinessProfile(): Promise<BusinessProfile> {
  const defaults = getDefaultBusinessProfile();

  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection<BusinessProfile & { key?: string }>(SETTINGS_COLLECTION);
      const doc = await col.findOne({ key: PROFILE_DOC_ID });
      if (doc) {
        const clean = stripMongoId<BusinessProfile & { key?: string }>(doc);
        const { key, ...profile } = clean;
        void key;
        return { ...defaults, ...profile };
      }
    }
  }

  const fileProfile = await readProfileFile();
  return fileProfile ? { ...defaults, ...fileProfile } : defaults;
}

export async function saveBusinessProfile(
  updates: Partial<BusinessProfile>
): Promise<BusinessProfile> {
  const current = await getBusinessProfile();
  const next: BusinessProfile = {
    ...current,
    ...updates,
    companyName: (updates.companyName ?? current.companyName).trim() || siteConfig.name,
    tagline: (updates.tagline ?? current.tagline).trim(),
    email: (updates.email ?? current.email).trim(),
    phone: (updates.phone ?? current.phone).trim(),
    website: (updates.website ?? current.website).trim(),
    address: (updates.address ?? current.address).trim(),
    gstin: (updates.gstin ?? current.gstin ?? '').trim(),
    pan: (updates.pan ?? current.pan ?? '').trim(),
    bankAccountName: (updates.bankAccountName ?? current.bankAccountName ?? '').trim(),
    bankName: (updates.bankName ?? current.bankName ?? '').trim(),
    bankAccountNumber: (updates.bankAccountNumber ?? current.bankAccountNumber ?? '').trim(),
    bankIfsc: (updates.bankIfsc ?? current.bankIfsc ?? '').trim(),
    upiId: (updates.upiId ?? current.upiId ?? '').trim(),
    signatoryName: (updates.signatoryName ?? current.signatoryName ?? 'Authorized Signatory').trim(),
    signatoryTitle: (updates.signatoryTitle ?? current.signatoryTitle ?? '').trim(),
    defaultPaymentTerms: (updates.defaultPaymentTerms ?? current.defaultPaymentTerms).trim(),
    defaultNotes: (updates.defaultNotes ?? current.defaultNotes).trim(),
    updatedAt: new Date().toISOString(),
  };

  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection<BusinessProfile & { key: string }>(SETTINGS_COLLECTION);
      await col.replaceOne(
        { key: PROFILE_DOC_ID },
        { ...next, key: PROFILE_DOC_ID },
        { upsert: true }
      );
      return next;
    }
  }

  await writeProfileFile(next);
  return next;
}
