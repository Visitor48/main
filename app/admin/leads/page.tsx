import { requireAdmin } from '@/lib/auth';
import { LeadStatus } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';

export default async function AdminLeadsPage() {
  await requireAdmin();
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: 'desc' } });

  async function updateStatus(formData: FormData) {
    'use server';
    const id = String(formData.get('id'));
    const status = String(formData.get('status')) as LeadStatus;
    await prisma.lead.update({ where: { id }, data: { status } });
    revalidatePath('/admin/leads');
  }

  return (
    <div>
      <h1>Заявки</h1>
      <table className="card">
        <thead><tr><th>Имя</th><th>Email</th><th>Сообщение</th><th>Статус</th></tr></thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.message}</td>
              <td>
                <form action={updateStatus}>
                  <input type="hidden" name="id" value={lead.id} />
                  <select name="status" defaultValue={lead.status}>
                    {Object.values(LeadStatus).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <button className="btn secondary" style={{ marginTop: 6 }}>OK</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
