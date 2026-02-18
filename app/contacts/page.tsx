import Link from 'next/link';
import { LeadForm } from '@/components/LeadForm';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { prisma } from '@/lib/prisma';

export default async function ContactsPage() {
  const settings = await prisma.siteSetting.findFirst();
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <h1>Контакты</h1>
        <p>Готов обсудить ваш проект.</p>
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <Link className="btn primary" href={`https://t.me/${settings?.telegramUsername ?? 'your_username'}`}>
            Написать в Telegram
          </Link>
          <Link className="btn secondary" href={`mailto:${settings?.contactEmail ?? 'email@example.com'}`}>
            {settings?.contactEmail ?? 'email@example.com'}
          </Link>
        </div>
        <LeadForm />
      </main>
      <SiteFooter />
    </>
  );
}
