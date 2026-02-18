import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { prisma } from '@/lib/prisma';

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' } });
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <h1>Блог</h1>
        <div className="grid cards">
          {posts.map((p) => (
            <article key={p.id} className="card">
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
              <Link href={`/blog/${p.slug}`}>Читать</Link>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
