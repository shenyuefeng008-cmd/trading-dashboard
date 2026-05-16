/**
 * 手动触发数据采集的API端点
 */

import { NextResponse } from 'next/server';
import { collectAndStoreData } from '@/lib/data-collector';

export async function POST() {
  try {
    const result = await collectAndStoreData();
    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
