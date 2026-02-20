# IRONLANDS RP

Production MVP для RP-проекта в сеттинге 1930-х (Noir/Art Deco): публичный сайт + админка + API + PostgreSQL.

## Выбор стека
- **Frontend:** Next.js 14 App Router + TypeScript + Tailwind.
- **Backend:** **NestJS** (отдельный сервис) — лучше для RBAC, webhooks, очередей, Swagger и масштабирования.
- **БД:** PostgreSQL + Prisma.
- **Очереди:** Redis + BullMQ (готово для Discord role jobs).
- **Storage:** S3-compatible (MinIO).
- **Платежи:** **Stripe** — зрелый webhook flow, подписки, chargeback events, тестовые инструменты.

## A) Архитектура (диаграмма словами)
1. Browser -> Next.js (SSR/ISR, ru default, i18n-ready).
2. Next.js -> Nest API (JWT access/refresh).
3. Nest API -> PostgreSQL (Prisma), Redis (jobs), MinIO (assets), Stripe (checkout/webhook), Discord API (server-side worker).
4. Webhook pipeline: Stripe -> `/payments/webhook` -> запись Payment/Subscription -> Discord role grant/revoke.

## B) Структура репозитория
- `apps/web` — публичный сайт и админка.
- `apps/api` — NestJS API, Prisma schema, seed, tests.
- `docker-compose.yml` — postgres/redis/minio.

## C) ERD (основное)
- `users` 1-N `refresh_tokens`, `payments`, `subscriptions`, `notifications`.
- `users` M-N `badges` через `user_badges`.
- `news` -> `users(author)`.
- `rule_sections` 1-N `rule_blocks`.
- `roadmap` 1-N `roadmap_items`.
- `gallery_albums` 1-N `gallery_assets`.
- `plans` используется в платежах/подписках.
- `audit_logs`, `site_settings` для админки.

## D) Основные REST endpoints
### Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`

### Content
- `GET /news`, `GET /news/:slug`, `POST/PATCH/DELETE /news/:id`
- `GET/POST /rules`
- `GET /roadmap`, `POST /roadmap/vote/:itemId`
- `GET /gallery/albums`

### Payments
- `POST /payments/checkout`
- `POST /payments/webhook`

### Infra
- `POST /uploads`
- `GET /health`
- Swagger: `/docs`

## E) Реализованные ключевые фичи
- Auth JWT access/refresh + bcrypt hashing.
- RBAC roles: Admin/Editor/Moderator/Support/User.
- Full CRUD module: News.
- Additional modules: Rules/Roadmap/Gallery.
- Upload endpoint с валидацией MIME.
- Stripe checkout + webhook confirm -> Payment+Subscription.
- Discord server-side placeholders: `linkDiscord`, `grantRole`, `revokeRole`.

## F) Админка
- `GET /admin/news` список новостей.
- `GET /admin/news/new` полноценная форма создания новости.

## G) Seed
- 3 новости, 2 раздела правил, 1 roadmap c 3 этапами, 1 галерея, 2 плана подписок.

## Быстрый запуск для новичка (Windows, чтобы просто посмотреть сайт)

### 1) Установите 2 программы
1. **Docker Desktop** (обязательно запустить его после установки).
2. **Node.js 20 LTS** (ставьте с официального установщика, npm идет вместе).

Проверка в **PowerShell**:
```powershell
docker --version
node -v
npm -v
```

### 2) Скачайте проект и откройте папку
- Распакуйте архив проекта в любую папку, например `D:\ironlands-rp`.
- Откройте эту папку в терминале PowerShell.

### 3) Создайте `.env`
В корне проекта выполните:
```powershell
copy .env.example .env
```
(Для первого просмотра менять значения не нужно.)

### 4) One-click запуск (самый простой)
- Просто дважды кликните по файлу **`start.bat`** в корне проекта.
- Скрипт сам:
  - создаст `.env` из `.env.example` (если нужно),
  - поднимет Docker-сервисы,
  - установит зависимости,
  - выполнит Prisma generate/migrate/seed,
  - откроет сайт и админку в браузере,
  - запустит dev-серверы.

Альтернатива через PowerShell:
```powershell
./scripts/run-local.ps1
```
Если PowerShell блокирует скрипт:
```powershell
Set-ExecutionPolicy -Scope Process Bypass
./scripts/run-local.ps1
```

### 5) Что открыть в браузере
- Сайт: http://localhost:3000
- Админка новостей: http://localhost:3000/admin/news
- API Swagger: http://localhost:4000/docs

### 6) Как остановить
В окне, где крутится `npm run dev`, нажмите `Ctrl + C`, затем:
```powershell
docker compose down
```

## H) Запуск
```bash
cp .env.example .env
docker compose up -d
npm install
npm run prisma:generate -w @ironlands/api
npm run prisma:migrate -w @ironlands/api
npm run prisma:seed -w @ironlands/api
npm run dev
```
- Web: `http://localhost:3000`
- API: `http://localhost:4000`
- Swagger: `http://localhost:4000/docs`
- MinIO console: `http://localhost:9001`

## I) Roadmap after MVP
1. UE5/launcher patcher status integration.
2. Whitelist + game account linking.
3. Full Discord OAuth + auto guild role sync worker.
4. 2FA TOTP, session device management.
5. Extended RBAC permissions matrix + moderation queue.
6. Audit log viewer and diff tool in admin.
