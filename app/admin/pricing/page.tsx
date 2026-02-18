import { requireAdmin } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { toSlug } from '@/lib/slug';

export default async function AdminPricingPage() {
  await requireAdmin();
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: 'asc' } });

  async function save(formData: FormData) {
    'use server';
    const id = String(formData.get('id') ?? '');
    const name = String(formData.get('name') ?? '');
    const data = {
      name,
      slug: toSlug(name),
      priceFrom: Number(formData.get('priceFrom') ?? 0),
      currency: String(formData.get('currency') ?? 'EUR'),
      featuresMd: String(formData.get('featuresMd') ?? ''),
      sortOrder: Number(formData.get('sortOrder') ?? 0)
    };
    if (id) await prisma.pricingPlan.update({ where: { id }, data });
    else await prisma.pricingPlan.create({ data });
    revalidatePath('/admin/pricing');
  }

  async function del(formData: FormData) {
    'use server';
    await prisma.pricingPlan.delete({ where: { id: String(formData.get('id')) } });
    revalidatePath('/admin/pricing');
  }

  return (
    <div>
      <h1>Тарифы</h1>
      <form action={save} className="card">
        <input name="name" placeholder="Название" required />
        <input name="priceFrom" type="number" placeholder="Цена" required />
        <textarea name="featuresMd" placeholder="Фичи" required />
        <button className="btn primary">Создать</button>
      </form>
      {plans.map((p) => (
        <div className="card" key={p.id} style={{ marginTop: 10 }}>
          <form action={save}>
            <input type="hidden" name="id" defaultValue={p.id} />
            <input name="name" defaultValue={p.name} required />
            <input name="priceFrom" type="number" defaultValue={p.priceFrom} required />
            <input name="currency" defaultValue={p.currency} required />
            <input name="sortOrder" type="number" defaultValue={p.sortOrder} required />
            <textarea name="featuresMd" defaultValue={p.featuresMd} required />
            <button className="btn secondary">Обновить</button>
          </form>
          <form action={del}><input type="hidden" name="id" value={p.id} /><button className="btn" style={{ background: '#5a2233' }}>Удалить</button></form>
        </div>
      ))}
    </div>
  );
}
