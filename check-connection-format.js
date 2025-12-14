// Проверка формата connection strings
require('dotenv').config({ path: '.env.local' });
require('dotenv').config({ path: '.env' });

console.log('🔍 Проверка формата connection strings...\n');

const dbUrl = process.env.DATABASE_URL;
const directUrl = process.env.DIRECT_URL;

if (!dbUrl) {
  console.error('❌ DATABASE_URL не найден!');
  process.exit(1);
}

if (!directUrl) {
  console.error('❌ DIRECT_URL не найден!');
  process.exit(1);
}

console.log('DATABASE_URL:');
console.log('  Длина:', dbUrl.length);
console.log('  Содержит [YOUR-PASSWORD]:', dbUrl.includes('[YOUR-PASSWORD]') ? '❌ ДА - нужно заменить!' : '✅ Нет');
console.log('  Содержит пароль:', dbUrl.includes('FOrM8isJrtGb6Kt4') ? '✅ Да' : '❌ Нет');
console.log('  Порт:', dbUrl.includes(':6543') ? '✅ 6543 (pooler)' : dbUrl.includes(':5432') ? '⚠️  5432 (может быть неправильно для pooler)' : '❌ Не найден');
console.log('  Параметры pooler:', dbUrl.includes('pgbouncer=true') ? '✅ Есть' : '❌ Нет - нужно добавить ?pgbouncer=true&connection_limit=1');

console.log('\nDIRECT_URL:');
console.log('  Длина:', directUrl.length);
console.log('  Содержит [YOUR-PASSWORD]:', directUrl.includes('[YOUR-PASSWORD]') ? '❌ ДА - нужно заменить!' : '✅ Нет');
console.log('  Содержит пароль:', directUrl.includes('FOrM8isJrtGb6Kt4') ? '✅ Да' : '❌ Нет');
console.log('  Порт:', directUrl.includes(':5432') ? '✅ 5432 (прямое подключение)' : '❌ Не найден');

console.log('\n💡 Рекомендуемый формат:');
console.log('DATABASE_URL: postgresql://postgres.vzmwtubcvjwxqntkprrg:FOrM8isJrtGb6Kt4@aws-1-eu-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1');
console.log('DIRECT_URL: postgresql://postgres:FOrM8isJrtGb6Kt4@db.vzmwtubcvjwxqntkprrg.supabase.co:5432/postgres');

