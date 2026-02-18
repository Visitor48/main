import Link from 'next/link';
import { LeadForm } from '@/components/LeadForm';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { prisma } from '@/lib/prisma';

export default async function HomePage() {
  const [services, cases, plans, testimonials, settings] = await Promise.all([
    prisma.service.findMany({ where: { published: true }, orderBy: { sortOrder: 'asc' }, take: 3 }),
    prisma.caseStudy.findMany({ where: { published: true }, take: 3 }),
    prisma.pricingPlan.findMany({ where: { published: true }, orderBy: { sortOrder: 'asc' } }),
    prisma.testimonial.findMany({ where: { published: true }, take: 3 }),
    prisma.siteSetting.findFirst()
  ]);

  return (
    <>
      <SiteHeader />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: 'Telegram Bots Studio',
              areaServed: 'EU',
              serviceType: 'Разработка Telegram-ботов'
            })
          }}
        />

        <section className="section container">
          <h1 style={{ fontSize: 52, marginBottom: 12 }}>Telegram-боты под ключ для бизнеса</h1>
          <p>Автоматизирую заявки, продажи и поддержку через Telegram.</p>
          <p>Запуск от 3 дней • Интеграции • Поддержка после запуска</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link className="btn primary" href={`https://t.me/${settings?.telegramUsername ?? 'your_username'}`}>
              Написать в Telegram
            </Link>
            <Link className="btn secondary" href="/contacts">
              Оставить заявку
            </Link>
          </div>
        </section>

        <section className="section container">
          <h2>Услуги</h2>
          <div className="grid cards">
            {services.map((item) => (
              <article key={item.id} className="card">
                <h3>{item.title}</h3>
                <p>{item.shortText}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section container">
          <h2>Кейсы</h2>
          <div className="grid cards">
            {cases.map((item) => (
              <article key={item.id} className="card">
                <h3>{item.title}</h3>
                <p>{item.result}</p>
                <Link href={`/cases/${item.slug}`}>Читать кейс →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="section container">
          <h2>Тарифы</h2>
          <div className="grid cards">
            {plans.map((item) => (
              <article key={item.id} className="card">
                <h3>{item.name}</h3>
                <p>от {item.priceFrom} {item.currency}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section container">
          <h2>Отзывы</h2>
          <div className="grid cards">
            {testimonials.map((t) => (
              <article key={t.id} className="card">
                <p>{'⭐'.repeat(t.rating)}</p>
                <p>{t.quote}</p>
                <small>{t.clientName}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="section container">
          <h2>Оставить заявку</h2>
          <LeadForm />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
