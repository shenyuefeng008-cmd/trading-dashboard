import { NextRequest, NextResponse } from 'next/server';
import { getAllIndices, upsertIndex } from '@/lib/db';

export async function GET() {
  try {
    const data = getAllIndices();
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
        upsertIndex(item);
      }
      return NextResponse.json({ success: true, count: body.length });
    }
    
    const result = upsertIndex(body);
    return NextResponse.json({ success: true, id: result.lastInsertRowid });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
