import { NextRequest, NextResponse } from 'next/server';
import { getLatestSentiment, insertSentiment } from '@/lib/db';

export async function GET() {
  try {
    const data = getLatestSentiment();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = insertSentiment(body);
    return NextResponse.json({ success: true, id: result.lastInsertRowid });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
