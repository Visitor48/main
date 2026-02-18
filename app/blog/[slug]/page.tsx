import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { prisma } from '@/lib/prisma';

export default async function BlogDetail({ params }: { params: { slug: string } }) {
  const post = await prisma.blogPost.findUnique({ where: { slug: params.slug } });
  if (!post || !post.published) notFound();

  return (
    <>
      <SiteHeader />
      <main className="container section">
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>
        <article dangerouslySetInnerHTML={{ __html: post.contentMd.replace(/\n/g, '<br/>') }} />
      </main>
      <SiteFooter />
    </>
  );
}
