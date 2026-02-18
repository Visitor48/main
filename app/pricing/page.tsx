import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { prisma } from '@/lib/prisma';

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ where: { published: true }, orderBy: { sortOrder: 'asc' } });
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <h1>Цены</h1>
        <div className="grid cards">
          {plans.map((p) => (
            <article key={p.id} className="card">
              <h3>{p.name}</h3>
              <p>от {p.priceFrom} {p.currency}</p>
              <pre style={{ whiteSpace: 'pre-wrap' }}>{p.featuresMd}</pre>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
