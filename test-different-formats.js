require('dotenv').config({ path: '.env.local' });
require('dotenv').config({ path: '.env' });
const { PrismaClient } = require('@prisma/client');

async function testFormat(url, name) {
  try {
    console.log(`\n🔍 Тест: ${name}`);
    const prisma = new PrismaClient({
      datasources: {
        db: { url: url }
      }
    });
    await prisma.$connect();
    const count = await prisma.job.count();
    console.log(`✅ Успешно! Вакансий: ${count}`);
    await prisma.$disconnect();
    return true;
  } catch (error) {
    console.log(`❌ Ошибка: ${error.message.substring(0, 80)}...`);
    return false;
  }
}

async function main() {
  const password = 'FOrM8isJrtGb6Kt4';
  
  console.log('🧪 Тестирование разных форматов connection strings...\n');
  
  // Вариант 1: Текущий формат
  const currentDbUrl = process.env.DATABASE_URL;
  if (currentDbUrl) {
    await testFormat(currentDbUrl, 'Текущий DATABASE_URL');
  }
  
  // Вариант 2: С простым postgres вместо postgres.vzmwtubcvjwxqntkprrg
  const format2 = `postgresql://postgres:${password}@aws-1-eu-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1`;
  await testFormat(format2, 'Формат 2: postgres (без project ref)');
  
  // Вариант 3: Direct connection
  const directUrl = process.env.DIRECT_URL;
  if (directUrl) {
    await testFormat(directUrl, 'DIRECT_URL');
  }
  
  // Вариант 4: Pooler с портом 5432 (как было в Supabase)
  const format4 = `postgresql://postgres.vzmwtubcvjwxqntkprrg:${password}@aws-1-eu-west-1.pooler.supabase.com:5432/postgres`;
  await testFormat(format4, 'Формат 4: Pooler порт 5432');
  
  console.log('\n💡 Если все не работают, возможно пароль неправильный');
  console.log('   Попробуйте сбросить пароль в Database Settings');
}

main();

