# PowerShell скрипт для настройки новой базы данных

Write-Host "🔧 Настройка новой базы данных..." -ForegroundColor Cyan
Write-Host ""

# Шаг 1: Генерация Prisma Client
Write-Host "1. Генерация Prisma Client..." -ForegroundColor Yellow
npx prisma generate

# Шаг 2: Применение схемы к базе данных
Write-Host ""
Write-Host "2. Применение схемы к базе данных..." -ForegroundColor Yellow
npx prisma db push

# Шаг 3: Проверка подключения
Write-Host ""
Write-Host "3. Проверка подключения..." -ForegroundColor Yellow
node test-supabase-connection.js

Write-Host ""
Write-Host "✅ Настройка завершена!" -ForegroundColor Green

