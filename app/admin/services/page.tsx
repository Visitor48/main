import { requireAdmin } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { toSlug } from '@/lib/slug';

export default async function AdminServicesPage() {
  await requireAdmin();
  const items = await prisma.service.findMany({ orderBy: { createdAt: 'desc' } });

  async function saveService(formData: FormData) {
    'use server';
    const id = String(formData.get('id') ?? '');
    const title = String(formData.get('title') ?? '');
    const shortText = String(formData.get('shortText') ?? '');
    const contentMd = String(formData.get('contentMd') ?? '');
    const slug = toSlug(title);

    if (id) await prisma.service.update({ where: { id }, data: { title, shortText, contentMd, slug } });
    else await prisma.service.create({ data: { title, shortText, contentMd, slug } });
    revalidatePath('/admin/services');
  }

  async function removeService(formData: FormData) {
    'use server';
    await prisma.service.delete({ where: { id: String(formData.get('id')) } });
    revalidatePath('/admin/services');
  }

  return (
    <div>
      <h1>Услуги</h1>
      <form action={saveService} className="card">
        <h3>Новая услуга</h3>
        <input name="title" placeholder="Название" required />
        <input name="shortText" placeholder="Коротко" required />
        <textarea name="contentMd" placeholder="Markdown" required />
        <button className="btn primary">Сохранить</button>
      </form>
      <div className="grid" style={{ marginTop: 16 }}>
        {items.map((s) => (
          <form key={s.id} action={saveService} className="card">
            <input type="hidden" name="id" defaultValue={s.id} />
            <input name="title" defaultValue={s.title} required />
            <input name="shortText" defaultValue={s.shortText} required />
            <textarea name="contentMd" defaultValue={s.contentMd} required />
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn secondary">Обновить</button>
            </div>
          </form>
        ))}
        {items.map((s) => (
          <form key={`${s.id}-del`} action={removeService}><input type="hidden" name="id" value={s.id} /><button className="btn" style={{ background: '#5a2233' }}>Удалить {s.title}</button></form>
        ))}
      </div>
    </div>
  );
}
