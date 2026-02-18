import { requireAdmin } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { toSlug } from '@/lib/slug';

export default async function AdminPagesPage() {
  await requireAdmin();
  const pages = await prisma.page.findMany({ orderBy: { slug: 'asc' } });
  const settings = await prisma.siteSetting.findFirst();

  async function savePage(formData: FormData) {
    'use server';
    const id = String(formData.get('id') ?? '');
    const title = String(formData.get('title') ?? '');
    const data = { title, slug: toSlug(title), contentMd: String(formData.get('contentMd') ?? '') };
    if (id) await prisma.page.update({ where: { id }, data });
    else await prisma.page.create({ data });
    revalidatePath('/admin/pages');
  }

  async function saveSettings(formData: FormData) {
    'use server';
    const current = await prisma.siteSetting.findFirst();
    const payload = {
      siteName: String(formData.get('siteName') ?? ''),
      telegramUsername: String(formData.get('telegramUsername') ?? ''),
      contactEmail: String(formData.get('contactEmail') ?? ''),
      defaultSeoTitle: String(formData.get('defaultSeoTitle') ?? ''),
      defaultSeoDescription: String(formData.get('defaultSeoDescription') ?? ''),
      analyticsId: String(formData.get('analyticsId') ?? '') || null
    };
    if (current) await prisma.siteSetting.update({ where: { id: current.id }, data: payload });
    else await prisma.siteSetting.create({ data: payload });
    revalidatePath('/admin/pages');
  }

  return (
    <div>
      <h1>Страницы и настройки</h1>
      <form action={saveSettings} className="card">
        <h3>Настройки сайта / SEO</h3>
        <input name="siteName" defaultValue={settings?.siteName ?? ''} placeholder="Название сайта" />
        <input name="telegramUsername" defaultValue={settings?.telegramUsername ?? ''} placeholder="Telegram username" />
        <input name="contactEmail" defaultValue={settings?.contactEmail ?? ''} placeholder="Контактный email" />
        <input name="defaultSeoTitle" defaultValue={settings?.defaultSeoTitle ?? ''} placeholder="SEO title" />
        <textarea name="defaultSeoDescription" defaultValue={settings?.defaultSeoDescription ?? ''} placeholder="SEO description" />
        <input name="analyticsId" defaultValue={settings?.analyticsId ?? ''} placeholder="Analytics ID" />
        <button className="btn primary">Сохранить настройки</button>
      </form>
      <form action={savePage} className="card" style={{ marginTop: 12 }}>
        <h3>Новая страница</h3>
        <input name="title" placeholder="Заголовок" required />
        <textarea name="contentMd" placeholder="Контент" required />
        <button className="btn secondary">Создать страницу</button>
      </form>
      {pages.map((p) => (
        <form key={p.id} action={savePage} className="card" style={{ marginTop: 12 }}>
          <input type="hidden" name="id" value={p.id} />
          <input name="title" defaultValue={p.title} required />
          <textarea name="contentMd" defaultValue={p.contentMd} required />
          <button className="btn secondary">Обновить</button>
        </form>
      ))}
    </div>
  );
}
