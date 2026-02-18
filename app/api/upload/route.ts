import { writeFile } from 'fs/promises';
import { join } from 'path';
import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';

export async function POST(req: NextRequest) {
  await requireAdmin();
  const formData = await req.formData();
  const file = formData.get('file') as File | null;
  if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 });

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
  const path = join(process.cwd(), 'public', 'uploads', filename);
  await writeFile(path, buffer);

  return NextResponse.json({ url: `/uploads/${filename}` });
}
