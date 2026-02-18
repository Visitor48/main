import { requireAdmin } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { logout } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function AdminDashboard() {
  await requireAdmin();
  const [leadsCount, postsCount, servicesCount, latestLeads] = await Promise.all([
    prisma.lead.count(),
    prisma.blogPost.count(),
    prisma.service.count(),
    prisma.lead.findMany({ take: 5, orderBy: { createdAt: 'desc' } })
  ]);

  async function handleLogout() {
    'use server';
    await logout();
    redirect('/admin/login');
  }

  return (
    <div>
      <h1>Дашборд</h1>
      <form action={handleLogout}><button className="btn secondary">Выйти</button></form>
      <div className="grid cards" style={{ marginTop: 16 }}>
        <div className="card"><h3>Заявки</h3><p>{leadsCount}</p></div>
        <div className="card"><h3>Посты</h3><p>{postsCount}</p></div>
        <div className="card"><h3>Услуги</h3><p>{servicesCount}</p></div>
      </div>
      <h2>Последние заявки</h2>
      <table className="card">
        <thead><tr><th>Имя</th><th>Email</th><th>Дата</th></tr></thead>
        <tbody>
          {latestLeads.map((lead) => (
            <tr key={lead.id}><td>{lead.name}</td><td>{lead.email}</td><td>{lead.createdAt.toLocaleDateString('ru-RU')}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
