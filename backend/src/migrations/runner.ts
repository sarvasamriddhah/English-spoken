import fs from 'fs';
import path from 'path';
import { db } from '@config/database';

const migrationsDir = path.join(__dirname);

async function runMigrations() {
  try {
    console.log('Running migrations...');

    const files = fs.readdirSync(migrationsDir).filter((f) => f.endsWith('.sql') && !f.startsWith('.'));
    files.sort();

    for (const file of files) {
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');

      console.log(`Running migration: ${file}`);
      await db.query(sql);
      console.log(`✓ Migration ${file} completed`);
    }

    console.log('\n✓ All migrations completed successfully');
    await db.close();
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

runMigrations();
