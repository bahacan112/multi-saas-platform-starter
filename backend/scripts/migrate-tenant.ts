import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as dotenv from 'dotenv';
import { sql } from 'drizzle-orm';
import { tenants } from '../src/db/schema';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle(pool);

async function createTenantSchema(
  tenantId: string,
  tenantName: string,
  subdomain: string,
) {
  const schemaName = `tenant_${subdomain.replace(/[^a-zA-Z0-9]/g, '')}`;

  console.log(`Creating global tenant record for ${subdomain}...`);
  await db
    .insert(tenants)
    .values({
      id: tenantId,
      name: tenantName,
      subdomain: subdomain,
      schemaName: schemaName,
    })
    .onConflictDoNothing();

  console.log(`Creating schema ${schemaName}...`);
  await db.execute(sql.raw(`CREATE SCHEMA IF NOT EXISTS "${schemaName}";`));

  console.log(`Creating tables in ${schemaName}...`);

  await db.execute(
    sql.raw(`
    CREATE TABLE IF NOT EXISTS "${schemaName}"."users" (
      "id" SERIAL PRIMARY KEY,
      "logto_id" VARCHAR(255) NOT NULL UNIQUE,
      "email" VARCHAR(255) NOT NULL,
      "name" VARCHAR(255),
      "is_active" BOOLEAN DEFAULT true,
      "created_at" TIMESTAMP DEFAULT now(),
      "updated_at" TIMESTAMP DEFAULT now()
    );
  `),
  );

  await db.execute(
    sql.raw(`
    CREATE TABLE IF NOT EXISTS "${schemaName}"."roles" (
      "id" SERIAL PRIMARY KEY,
      "name" VARCHAR(50) NOT NULL UNIQUE,
      "description" TEXT
    );
  `),
  );

  await db.execute(
    sql.raw(`
    CREATE TABLE IF NOT EXISTS "${schemaName}"."user_roles" (
      "id" SERIAL PRIMARY KEY,
      "user_id" INTEGER REFERENCES "${schemaName}"."users"("id"),
      "role_id" INTEGER REFERENCES "${schemaName}"."roles"("id")
    );
  `),
  );

  await db.execute(
    sql.raw(`
    CREATE TABLE IF NOT EXISTS "${schemaName}"."test_content" (
      "id" SERIAL PRIMARY KEY,
      "title" VARCHAR(255) NOT NULL,
      "content" TEXT,
      "created_at" TIMESTAMP DEFAULT now()
    );
  `),
  );

  console.log(`Successfully migrated tenant: ${subdomain}`);
  process.exit(0);
}

// Komut satırından parametreleri al (npm run migrate:tenant <id> <name> <subdomain>)
const args = process.argv.slice(2);
if (args.length >= 3) {
  createTenantSchema(args[0], args[1], args[2]).catch((err) => {
    console.error(err);
    process.exit(1);
  });
} else {
  console.log('Test ortamı (tenant1) oluşturuluyor...');
  createTenantSchema('tenant1_logto_id', 'Acme Corp', 'tenant1').catch(
    (err) => {
      console.error(err);
      process.exit(1);
    },
  );
}
