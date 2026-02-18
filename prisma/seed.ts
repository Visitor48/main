import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';
import slugify from 'slugify';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'ChangeMe123!';

  await prisma.siteSetting.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      siteName: 'Telegram Bots Studio'
    }
  });

  const passwordHash = await bcrypt.hash(adminPassword, 10);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash, role: Role.ADMIN, name: 'Admin' },
    create: { email: adminEmail, passwordHash, role: Role.ADMIN, name: 'Admin' }
  });

  const services = [
    ['Лид-боты', 'Сбор заявок в CRM', 'Формы, квизы, интеграции с CRM и Google Sheets.'],
    ['Бот записи', 'Автоматизация записи', 'Запись, перенос и напоминания клиентам.'],
    ['Бот-магазин', 'Каталог и оплата', 'Каталог, корзина и прием оплаты внутри бота.']
  ];

  for (const [i, [title, shortText, contentMd]] of services.entries()) {
    await prisma.service.upsert({
      where: { slug: slugify(title, { lower: true, strict: true }) },
      update: {},
      create: {
        slug: slugify(title, { lower: true, strict: true }),
        title,
        shortText,
        contentMd,
        sortOrder: i
      }
    });
  }

  const cases = [
    ['Салон красоты', 'beauty-salon', 'Beauty', 'Снизить нагрузку', 'Бот записи', '-35% пропусков'],
    ['Онлайн-школа', 'online-school', 'EdTech', 'Автопродажи курса', 'Бот-воронка', '+27% оплат'],
    ['Сервис доставки', 'delivery-service', 'Delivery', 'Разгрузить поддержку', 'FAQ+оператор', '-42% однотипных запросов']
  ];

  for (const item of cases) {
    const [title, slug, industry, challenge, solution, result] = item;
    await prisma.caseStudy.upsert({
      where: { slug },
      update: {},
      create: { title, slug, industry, challenge, solution, result, contentMd: `${challenge}\n\n${solution}` }
    });
  }

  const posts = [
    ['5 сценариев Telegram-бота для малого бизнеса', 'Практичные идеи для внедрения за 1-2 недели.'],
    ['Как считать окупаемость бота', 'Формула ROI и метрики для собственника.'],
    ['Интеграция Telegram-бота с CRM', 'Пошаговая схема без боли.']
  ];

  for (const [title, excerpt] of posts) {
    const slug = slugify(title, { lower: true, strict: true });
    await prisma.blogPost.upsert({
      where: { slug },
      update: {},
      create: { slug, title, excerpt, contentMd: `${excerpt}\n\nПодробная статья...` }
    });
  }

  await prisma.pricingPlan.createMany({
    data: [
      { slug: 'start', name: 'Старт', priceFrom: 250, featuresMd: '- До 5 экранов\n- Без сложных интеграций', sortOrder: 1 },
      { slug: 'business', name: 'Бизнес', priceFrom: 600, featuresMd: '- CRM\n- Автоматизация\n- Аналитика', sortOrder: 2, highlighted: true },
      { slug: 'pro', name: 'Про', priceFrom: 1000, featuresMd: '- Платежи\n- API\n- Сложная логика', sortOrder: 3 }
    ],
    skipDuplicates: true
  });

  await prisma.testimonial.createMany({
    data: [
      { clientName: 'Иван', company: 'Beauty Studio', quote: 'Сделали за 5 дней, заявки автоматом.' },
      { clientName: 'Мария', company: 'Online School', quote: 'Конверсия выросла заметно.' },
      { clientName: 'Алексей', company: 'Delivery Service', quote: 'Поддержка разгрузилась почти вдвое.' }
    ],
    skipDuplicates: true
  });
}

main().finally(async () => prisma.$disconnect());
