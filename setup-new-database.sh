#!/bin/bash
# Скрипт для настройки новой базы данных

echo "🔧 Настройка новой базы данных..."
echo ""

# Шаг 1: Генерация Prisma Client
echo "1. Генерация Prisma Client..."
npx prisma generate

# Шаг 2: Применение схемы к базе данных
echo ""
echo "2. Применение схемы к базе данных..."
npx prisma db push

# Шаг 3: Проверка подключения
echo ""
echo "3. Проверка подключения..."
node test-supabase-connection.js

echo ""
echo "✅ Настройка завершена!"

