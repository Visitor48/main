import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { prisma } from '@/lib/prisma';

export default async function CasesPage() {
  const cases = await prisma.caseStudy.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' } });
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <h1>Кейсы</h1>
        <div className="grid cards">
          {cases.map((c) => (
            <article key={c.id} className="card">
              <h3>{c.title}</h3>
              <p>{c.result}</p>
              <Link href={`/cases/${c.slug}`}>Открыть</Link>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
