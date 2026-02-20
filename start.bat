@echo off
setlocal EnableExtensions
cd /d "%~dp0"

echo ============================================
echo        IRONLANDS RP - ONE CLICK START
echo ============================================

echo [1/8] Проверка Docker...
docker --version >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Docker Desktop не найден. Установите Docker Desktop и запустите его.
  pause
  exit /b 1
)

echo [2/8] Проверка Node.js...
node -v >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js не найден. Установите Node.js 20 LTS.
  pause
  exit /b 1
)

echo [3/8] Подготовка .env...
if not exist .env (
  if exist .env.example (
    copy /Y .env.example .env >nul
    echo [OK] Создан .env из .env.example
  ) else (
    echo [ERROR] Не найден .env.example
    pause
    exit /b 1
  )
) else (
  echo [OK] .env уже существует
)

echo [4/8] Запуск инфраструктуры Docker...
docker compose up -d
if errorlevel 1 (
  echo [ERROR] Не удалось поднять docker compose.
  pause
  exit /b 1
)

echo [5/8] Установка зависимостей...
call npm install
if errorlevel 1 (
  echo [ERROR] npm install завершился с ошибкой.
  pause
  exit /b 1
)

echo [6/8] Prisma generate/migrate/seed...
call npm run prisma:generate -w @ironlands/api || goto :prisma_error
call npm run prisma:migrate -w @ironlands/api || goto :prisma_error
call npm run prisma:seed -w @ironlands/api || goto :prisma_error
goto :after_prisma

:prisma_error
echo [ERROR] Prisma шаг завершился с ошибкой.
pause
exit /b 1

:after_prisma
echo [7/8] Открываю сайт в браузере...
start "" http://localhost:3000
start "" http://localhost:3000/admin/news

echo [8/8] Запуск dev-серверов (не закрывайте это окно)...
echo Для остановки: нажмите Ctrl+C, затем выполните docker compose down
call npm run dev

endlocal
