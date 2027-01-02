import { MongoClient, type Db, type Document } from 'mongodb';

const globalForMongo = globalThis as unknown as {
  __vaidexMongoClientPromise?: Promise<MongoClient>;
  __vaidexMongoIndexesReady?: boolean;
};

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export function getMongoDbName(): string {
  if (process.env.MONGODB_DB?.trim()) {
    return process.env.MONGODB_DB.trim();
  }
  const uri = process.env.MONGODB_URI?.trim() || '';
  const match = uri.match(/^mongodb(?:\+srv)?:\/\/[^/]+\/([^?]+)/i);
  if (match && match[1]) {
    return decodeURIComponent(match[1]);
  }
  return 'vaidextech';
}

export async function getMongoClient(): Promise<MongoClient | null> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return null;

  if (!globalForMongo.__vaidexMongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
      autoSelectFamily: false,
    });
    globalForMongo.__vaidexMongoClientPromise = client.connect().catch(err => {
      globalForMongo.__vaidexMongoClientPromise = undefined;
      throw err;
    });
  }

  return globalForMongo.__vaidexMongoClientPromise;
}

async function ensureIndexes(db: Db): Promise<void> {
  if (globalForMongo.__vaidexMongoIndexesReady) return;
  try {
    await Promise.all([
      db.collection('blog_posts').createIndex({ slug: 1 }, { unique: true }),
      db.collection('blog_posts').createIndex({ status: 1, createdAt: -1 }),
      db.collection('jobs').createIndex({ slug: 1 }, { unique: true }),
      db.collection('jobs').createIndex({ status: 1, createdAt: -1 }),
      db.collection('job_applications').createIndex({ jobSlug: 1, createdAt: -1 }),
      db.collection('billing_documents').createIndex({ id: 1 }, { unique: true }),
      db.collection('billing_documents').createIndex({ documentNumber: 1 }, { unique: true }),
      db.collection('billing_documents').createIndex({ type: 1, updatedAt: -1 }),
      db.collection('contact_enquiries').createIndex({ id: 1 }, { unique: true }),
      db.collection('contact_enquiries').createIndex({ status: 1, createdAt: -1 }),
    ]);
    globalForMongo.__vaidexMongoIndexesReady = true;
  } catch (error) {
    console.error('[MongoDB] Failed to ensure indexes:', error);
  }
}

export async function getMongoDb(): Promise<Db | null> {
  const client = await getMongoClient();
  if (!client) return null;
  const db = client.db(getMongoDbName());
  await ensureIndexes(db);
  return db;
}

export function stripMongoId<T>(doc: Document): T {
  const { _id, ...rest } = doc;
  void _id;
  return rest as T;
}
