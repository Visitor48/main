import { requireAdmin } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';

export default async function AdminTestimonialsPage() {
  await requireAdmin();
  const items = await prisma.testimonial.findMany({ orderBy: { createdAt: 'desc' } });

  async function save(formData: FormData) {
    'use server';
    const id = String(formData.get('id') ?? '');
    const data = {
      clientName: String(formData.get('clientName') ?? ''),
      company: String(formData.get('company') ?? ''),
      quote: String(formData.get('quote') ?? ''),
      rating: Number(formData.get('rating') ?? 5)
    };
    if (id) await prisma.testimonial.update({ where: { id }, data });
    else await prisma.testimonial.create({ data });
    revalidatePath('/admin/testimonials');
  }

  async function del(formData: FormData) {
    'use server';
    await prisma.testimonial.delete({ where: { id: String(formData.get('id')) } });
    revalidatePath('/admin/testimonials');
  }

  return (
    <div>
      <h1>Отзывы</h1>
      <form action={save} className="card">
        <input name="clientName" placeholder="Клиент" required />
        <input name="company" placeholder="Компания" />
        <input name="rating" type="number" min={1} max={5} defaultValue={5} />
        <textarea name="quote" placeholder="Отзыв" required />
        <button className="btn primary">Создать</button>
      </form>
      {items.map((i) => (
        <div key={i.id} className="card" style={{ marginTop: 10 }}>
          <form action={save}>
            <input type="hidden" name="id" value={i.id} />
            <input name="clientName" defaultValue={i.clientName} />
            <input name="company" defaultValue={i.company ?? ''} />
            <input name="rating" defaultValue={i.rating} type="number" min={1} max={5} />
            <textarea name="quote" defaultValue={i.quote} />
            <button className="btn secondary">Обновить</button>
          </form>
          <form action={del}><input type="hidden" name="id" value={i.id} /><button className="btn" style={{ background: '#5a2233' }}>Удалить</button></form>
        </div>
      ))}
    </div>
  );
}
