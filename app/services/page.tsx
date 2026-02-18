import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { prisma } from '@/lib/prisma';

export default async function ServicesPage() {
  const services = await prisma.service.findMany({ where: { published: true }, orderBy: { sortOrder: 'asc' } });
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <h1>Услуги</h1>
        <div className="grid cards">
          {services.map((s) => (
            <article key={s.id} className="card">
              <h3>{s.title}</h3>
              <p>{s.shortText}</p>
              <div dangerouslySetInnerHTML={{ __html: s.contentMd.replace(/\n/g, '<br/>') }} />
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
