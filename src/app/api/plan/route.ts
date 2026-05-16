import { NextRequest, NextResponse } from 'next/server';
import { getThreeTierPlan, clearAndInsertThreeTierPlan } from '@/lib/db';

export async function GET() {
  try {
    const data = getThreeTierPlan();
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
    
    if (!Array.isArray(body)) {
      return NextResponse.json(
        { success: false, error: 'Expected array of plans' },
        { status: 400 }
      );
    }
    
    clearAndInsertThreeTierPlan(body);
    return NextResponse.json({ success: true, count: body.length });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
