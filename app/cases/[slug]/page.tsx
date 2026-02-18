import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { prisma } from '@/lib/prisma';

export default async function CaseDetail({ params }: { params: { slug: string } }) {
  const item = await prisma.caseStudy.findUnique({ where: { slug: params.slug } });
  if (!item || !item.published) notFound();

  return (
    <>
      <SiteHeader />
      <main className="container section">
        <h1>{item.title}</h1>
        <p><strong>Задача:</strong> {item.challenge}</p>
        <p><strong>Решение:</strong> {item.solution}</p>
        <p><strong>Результат:</strong> {item.result}</p>
      </main>
      <SiteFooter />
    </>
  );
}
