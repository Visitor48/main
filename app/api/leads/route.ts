import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { allowByRateLimit } from '@/lib/rate-limit';
import { notifyLead } from '@/lib/notify';
import { leadSchema } from '@/lib/validation';

export async function POST(req: NextRequest) {
  const ip = req.ip ?? req.headers.get('x-forwarded-for') ?? 'unknown';
  if (!allowByRateLimit(ip.toString())) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  const body = await req.json();
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  if (parsed.data.honeypot) return NextResponse.json({ ok: true });

  const lead = await prisma.lead.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company: parsed.data.company,
      message: parsed.data.message,
      source: parsed.data.source ?? 'site'
    }
  });

  await notifyLead(`Новая заявка #${lead.id}\nИмя: ${lead.name}\nEmail: ${lead.email}\nСообщение: ${lead.message}`);
  return NextResponse.json({ ok: true });
}
