import { NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import { join } from 'path';

export async function GET() {
  try {
    const sql = readFileSync(join(process.cwd(), 'supabase', 'schema.sql'), 'utf-8');
    return new NextResponse(sql, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': 'attachment; filename="schema.sql"',
      },
    });
  } catch {
    return NextResponse.json({ error: 'schema.sql not found' }, { status: 404 });
  }
}
