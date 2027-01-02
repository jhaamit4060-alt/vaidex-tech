import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getMongoDb, getMongoDbName, isMongoConfigured } from '@/lib/mongodb';

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json({
      mode: 'local-json',
      connected: false,
      database: null,
    });
  }

  try {
    const db = await getMongoDb();
    if (!db) {
      return NextResponse.json({
        mode: 'local-json',
        connected: false,
        database: null,
      });
    }
    await db.command({ ping: 1 });
    return NextResponse.json({
      mode: 'mongodb',
      connected: true,
      database: getMongoDbName(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        mode: 'mongodb',
        connected: false,
        database: getMongoDbName(),
        error: error instanceof Error ? error.message : 'MongoDB connection failed',
      },
      { status: 500 }
    );
  }
}
