import { NextRequest, NextResponse } from 'next/server';
import { getWatchStocks, upsertWatchStock } from '@/lib/db';

export async function GET() {
  try {
    const data = getWatchStocks();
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
    
    // 支持批量更新
    if (Array.isArray(body)) {
      for (const item of body) {
        upsertWatchStock(item);
      }
      return NextResponse.json({ success: true, count: body.length });
    }
    
    const result = upsertWatchStock(body);
    return NextResponse.json({ success: true, id: result.lastInsertRowid });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
