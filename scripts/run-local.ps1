Write-Host "[IRONLANDS] Поднимаю инфраструктуру (Postgres/Redis/MinIO)..."
docker compose up -d

Write-Host "[IRONLANDS] Устанавливаю зависимости..."
npm install

Write-Host "[IRONLANDS] Готовлю Prisma..."
npm run prisma:generate -w @ironlands/api
npm run prisma:migrate -w @ironlands/api
npm run prisma:seed -w @ironlands/api

Write-Host "[IRONLANDS] Запускаю сайт и API..."
npm run dev
