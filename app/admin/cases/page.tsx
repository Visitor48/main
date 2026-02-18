import { requireAdmin } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { toSlug } from '@/lib/slug';

export default async function AdminCasesPage() {
  await requireAdmin();
  const items = await prisma.caseStudy.findMany({ orderBy: { createdAt: 'desc' } });

  async function saveCase(formData: FormData) {
    'use server';
    const id = String(formData.get('id') ?? '');
    const title = String(formData.get('title') ?? '');
    const data = {
      title,
      slug: toSlug(title),
      industry: String(formData.get('industry') ?? ''),
      challenge: String(formData.get('challenge') ?? ''),
      solution: String(formData.get('solution') ?? ''),
      result: String(formData.get('result') ?? ''),
      contentMd: String(formData.get('contentMd') ?? '')
    };
    if (id) await prisma.caseStudy.update({ where: { id }, data });
    else await prisma.caseStudy.create({ data });
    revalidatePath('/admin/cases');
  }

  async function removeCase(formData: FormData) {
    'use server';
    await prisma.caseStudy.delete({ where: { id: String(formData.get('id')) } });
    revalidatePath('/admin/cases');
  }

  return <CrudCase items={items} saveCase={saveCase} removeCase={removeCase} />;
}

function CrudCase({ items, saveCase, removeCase }: any) {
  return (
    <div>
      <h1>Кейсы</h1>
      <form action={saveCase} className="card">
        <input name="title" placeholder="Название" required />
        <input name="industry" placeholder="Отрасль" required />
        <input name="challenge" placeholder="Задача" required />
        <input name="solution" placeholder="Решение" required />
        <input name="result" placeholder="Результат" required />
        <textarea name="contentMd" placeholder="Описание" required />
        <button className="btn primary">Создать</button>
      </form>
      {items.map((c: any) => (
        <div className="card" key={c.id} style={{ marginTop: 12 }}>
          <form action={saveCase}>
            <input type="hidden" name="id" defaultValue={c.id} />
            <input name="title" defaultValue={c.title} required />
            <input name="industry" defaultValue={c.industry} required />
            <input name="challenge" defaultValue={c.challenge} required />
            <input name="solution" defaultValue={c.solution} required />
            <input name="result" defaultValue={c.result} required />
            <textarea name="contentMd" defaultValue={c.contentMd} required />
            <button className="btn secondary">Обновить</button>
          </form>
          <form action={removeCase}><input type="hidden" name="id" value={c.id} /><button className="btn" style={{ background: '#5a2233' }}>Удалить</button></form>
        </div>
      ))}
    </div>
  );
}
