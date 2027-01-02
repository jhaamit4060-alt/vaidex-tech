import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { cookies } from 'next/headers';
import { getMongoDb, isMongoConfigured, stripMongoId } from '@/lib/mongodb';

export const ADMIN_COOKIE_NAME = 'tv_admin_session';

const SECURITY_COLLECTION = 'admin_security';
const SECURITY_DOC_KEY = 'primary_admin_credentials';
const SECURITY_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'admin-security.json');

interface StoredAdminSecurity {
  key: string;
  passwordSalt: string;
  passwordHash: string;
  updatedAt: string;
}

function getEnvAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'vaidextech-admin-2026';
}

function getSessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || `tv-secret-${getEnvAdminPassword()}`;
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function safeTimingEqual(aStr: string, bStr: string): boolean {
  const a = Buffer.from(aStr);
  const b = Buffer.from(bStr);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

async function readStoredSecurity(): Promise<StoredAdminSecurity | null> {
  if (isMongoConfigured()) {
    try {
      const db = await getMongoDb();
      if (db) {
        const doc = await db
          .collection<StoredAdminSecurity>(SECURITY_COLLECTION)
          .findOne({ key: SECURITY_DOC_KEY });
        if (doc) {
          return stripMongoId<StoredAdminSecurity>(doc);
        }
      }
    } catch (error) {
      console.error('[AdminAuth] Failed reading MongoDB credentials:', error);
    }
  }

  try {
    const raw = await fs.readFile(SECURITY_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as StoredAdminSecurity;
    if (parsed?.passwordSalt && parsed?.passwordHash) {
      return parsed;
    }
  } catch {
    // no local override file yet
  }

  return null;
}

export async function getAdminPasswordStatus(): Promise<{
  source: 'database' | 'env';
  updatedAt: string | null;
}> {
  const stored = await readStoredSecurity();
  if (stored) {
    return { source: 'database', updatedAt: stored.updatedAt };
  }
  return { source: 'env', updatedAt: null };
}

export async function verifyAdminPassword(input: string): Promise<boolean> {
  if (!input) return false;

  const stored = await readStoredSecurity();
  if (stored) {
    const computed = hashPassword(input, stored.passwordSalt);
    return safeTimingEqual(computed, stored.passwordHash);
  }

  return safeTimingEqual(input, getEnvAdminPassword());
}

export async function updateAdminPassword(newPassword: string): Promise<{ updatedAt: string }> {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = hashPassword(newPassword, salt);
  const updatedAt = new Date().toISOString();

  const record: StoredAdminSecurity = {
    key: SECURITY_DOC_KEY,
    passwordSalt: salt,
    passwordHash: hash,
    updatedAt,
  };

  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      await db
        .collection<StoredAdminSecurity>(SECURITY_COLLECTION)
        .replaceOne({ key: SECURITY_DOC_KEY }, record, { upsert: true });
      return { updatedAt };
    }
  }

  await fs.writeFile(SECURITY_FILE_PATH, JSON.stringify(record, null, 2) + '\n', 'utf-8');
  return { updatedAt };
}

export function createSessionToken(): string {
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 days
  const payload = `${expiresAt}`;
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('hex');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('hex');

  return safeTimingEqual(sig, expectedSig);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
