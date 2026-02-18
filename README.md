# Telegram Bots Portfolio + CMS

Production-ready starter: публичный сайт-портфолио + админка + PostgreSQL.

## Стек
- **Frontend/SSR:** Next.js 14 (App Router)
- **Backend API:** Route Handlers + Server Actions
- **DB/ORM:** PostgreSQL + Prisma
- **Auth:** email/password, роли `ADMIN`/`EDITOR`, cookie sessions
- **Storage:** local `public/uploads` (можно заменить на S3)

## Функционал
- Публичные страницы: Главная, Услуги, Кейсы(+детальная), Цены, Блог(+статья), Контакты.
- Форма заявки с валидацией (Zod), honeypot и rate-limit.
- Сохранение заявок в БД + уведомления в Telegram/email.
- CMS: CRUD для Services, Cases, PricingPlans, Testimonials, BlogPosts, Pages, Leads.
- SEO: metadata, OpenGraph-ready, `sitemap.xml`, `robots.txt`, ЧПУ slug.

## Быстрый старт локально (без Docker)
```bash
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev
npm run seed
npm run dev
```

## Запуск через Docker Compose
```bash
docker compose up --build
```
App: http://localhost:3000
Admin: http://localhost:3000/admin/login

## Деплой (Render/Fly.io)
1. Создать managed PostgreSQL.
2. Задать env: `DATABASE_URL`, `SESSION_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `APP_URL`.
3. На deploy: `npx prisma migrate deploy && npm run seed && npm run build`.
4. Start command: `npm run start`.

## Production checklist
- [ ] Сменить `SESSION_SECRET` и пароль админа.
- [ ] Включить HTTPS + secure cookies.
- [ ] Подключить внешний storage (S3) вместо local uploads.
- [ ] Настроить CAPTCHA/reCAPTCHA.
- [ ] Перевести rate-limit на Redis.
- [ ] Подключить monitoring/logging (Sentry + structured logs).
- [ ] Регулярные backup БД.

## Репозиторий (структура)
См. дерево в ответе агента и код в файлах.
