@echo off
echo [IRONLANDS] Поднимаю инфраструктуру (Postgres/Redis/MinIO)...
docker compose up -d

echo [IRONLANDS] Устанавливаю зависимости...
call npm install

echo [IRONLANDS] Готовлю Prisma...
call npm run prisma:generate -w @ironlands/api
call npm run prisma:migrate -w @ironlands/api
call npm run prisma:seed -w @ironlands/api

echo [IRONLANDS] Запускаю сайт и API...
call npm run dev
