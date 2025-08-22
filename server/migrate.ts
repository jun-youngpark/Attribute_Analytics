import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import postgres from 'postgres';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function runMigrations() {
  const DATABASE_URL = (process.env.DATABASE_URL || 'postgresql://postgres:postgres@127.0.0.1:54322/postgres').trim();
  console.log('🔗 Connecting to database for migration:', DATABASE_URL);

  let sql;
  if (process.env.NODE_ENV === 'production' && DATABASE_URL.includes('/cloudsql/')) {
    // Cloud SQL Unix socket connection - parse manually
    console.log('Using Cloud SQL socket connection for migration');
    const match = DATABASE_URL.match(/postgresql:\/\/([^:]+):([^@]+)@\/([^?]+)\?host=(.+)/);
    if (match) {
      const [, username, password, database, socketPath] = match;
      sql = postgres({
        host: socketPath,
        database: database,
        username: username,
        password: password,
        debug: false,
      });
    } else {
      throw new Error('Invalid Cloud SQL connection string format');
    }
  } else {
    // Standard connection
    sql = postgres(DATABASE_URL);
  }

  try {
    console.log('📋 Running migration...');
    
    // Read migration file
    const migrationPath = join(__dirname, '..', 'migrations', '0001_initial.sql');
    const migrationSQL = readFileSync(migrationPath, 'utf8');
    
    // Execute migration
    await sql.unsafe(migrationSQL);
    
    console.log('✅ Migration completed successfully');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  } finally {
    await sql.end();
  }
}

runMigrations().catch(console.error);