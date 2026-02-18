import { requireAdmin } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { toSlug } from '@/lib/slug';

export default async function AdminPostsPage() {
  await requireAdmin();
  const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: 'desc' } });

  async function save(formData: FormData) {
    'use server';
    const id = String(formData.get('id') ?? '');
    const title = String(formData.get('title') ?? '');
    const data = {
      title,
      slug: toSlug(title),
      excerpt: String(formData.get('excerpt') ?? ''),
      contentMd: String(formData.get('contentMd') ?? '')
    };
    if (id) await prisma.blogPost.update({ where: { id }, data });
    else await prisma.blogPost.create({ data });
    revalidatePath('/admin/posts');
  }

  async function del(formData: FormData) {
    'use server';
    await prisma.blogPost.delete({ where: { id: String(formData.get('id')) } });
    revalidatePath('/admin/posts');
  }

  return (
    <div>
      <h1>Посты</h1>
      <form action={save} className="card">
        <input name="title" placeholder="Заголовок" required />
        <input name="excerpt" placeholder="Кратко" required />
        <textarea name="contentMd" placeholder="Контент" required />
        <button className="btn primary">Создать</button>
      </form>
      {posts.map((p) => (
        <div className="card" key={p.id} style={{ marginTop: 10 }}>
          <form action={save}>
            <input type="hidden" name="id" defaultValue={p.id} />
            <input name="title" defaultValue={p.title} required />
            <input name="excerpt" defaultValue={p.excerpt} required />
            <textarea name="contentMd" defaultValue={p.contentMd} required />
            <button className="btn secondary">Обновить</button>
          </form>
          <form action={del}><input type="hidden" name="id" value={p.id} /><button className="btn" style={{ background: '#5a2233' }}>Удалить</button></form>
        </div>
      ))}
    </div>
  );
}
