import { PrismaClient, Role, NewsStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';
const prisma = new PrismaClient();
async function main() {
  const admin = await prisma.user.upsert({
    where: { email: 'admin@ironlands.local' },
    update: {},
    create: { email: 'admin@ironlands.local', passwordHash: await bcrypt.hash('Admin123!', 10), nickname: 'Consigliere', role: Role.ADMIN },
  });
  await prisma.news.createMany({ data: [
    { slug:'city-awakens', title:'Город пробуждается', excerpt:'Старт сезона в IRONLANDS RP.', content:'Нуарный город ждет новых героев.', tags:['анонс','сезон'], status: NewsStatus.PUBLISHED, publishedAt:new Date(), authorId:admin.id },
    { slug:'patch-0-1', title:'Патч 0.1', excerpt:'Баланс фракций и транспорт.', content:'Исправления и улучшения.', tags:['патч'], status: NewsStatus.PUBLISHED, publishedAt:new Date(), authorId:admin.id },
    { slug:'founders-club', title:'Клуб основателей', excerpt:'Новые подписки и бейджи.', content:'Запуск донат-пакетов.', tags:['донат'], status: NewsStatus.PUBLISHED, publishedAt:new Date(), authorId:admin.id }
  ], skipDuplicates:true });
  const law = await prisma.ruleSection.create({ data:{ key:'law', title:'Общие правила', blocks:{ create:[{anchor:'respect',title:'Уважение',body:'Запрещены оскорбления.',sort:1}]}}});
  await prisma.ruleSection.create({ data:{ key:'crime', title:'Криминальный кодекс', blocks:{ create:[{anchor:'raid',title:'Налеты',body:'Только по сценарию.',sort:1}]}}});
  await prisma.roadmap.create({ data:{ quarter:'Q1 1936', title:'Пульс мегаполиса', description:'Основные системы', status:'in-progress', items:{ create:[{feature:'Фракционные контракты',status:'planned'},{feature:'Голосовой радио-эфир',status:'in-progress'},{feature:'Новый район Dockside',status:'planned'}]}}});
  await prisma.galleryAlbum.create({ data:{ title:'Ночной город', description:'Арт-деко и мокрый асфальт', tags:['noir'], assets:{ create:[{ type:'image', url:'https://placehold.co/1200x800?text=IRONLANDS', tags:['promo']}]}}});
  await prisma.plan.createMany({ data:[{code:'bronze', title:'Bronze Pass', priceCents:499, currency:'RUB', interval:'month', benefits:['Бейдж Bronze']},{code:'gold', title:'Gold Syndicate', priceCents:999, currency:'RUB', interval:'month', benefits:['Бейдж Gold','Приоритетная очередь']}], skipDuplicates:true});
  console.log('Seed done', law.id);
}
main().finally(()=>prisma.$disconnect());
