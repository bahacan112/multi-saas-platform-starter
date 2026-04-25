import { Injectable, Scope, Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { getTenantSchema, tenants } from './schema';

const globalPool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    'postgres://postgres:postgres@localhost:5432/saas_db',
});

// Create a singleton global DB instance for the public schema
const globalDb = drizzle(globalPool, { schema: { tenants } });

@Injectable({ scope: Scope.REQUEST })
export class DbService {
  private tenantDb: NodePgDatabase<ReturnType<typeof getTenantSchema>>;
  public tenantSchema: ReturnType<typeof getTenantSchema>;

  constructor(@Inject(REQUEST) private request: any) {
    // 1. Host header'ından subdomaini bul (örneğin: tenant1.localhost:3000 -> tenant1)
    const host = request.headers['host'] || '';
    const subdomain = host.split('.')[0];

    // Geçici olarak subdomain'i tenantId olarak kullanıyoruz.
    // İleride TenantInterceptor ile globalDb üzerinden gerçek schema_name bulunacak.
    const schemaName = `tenant_${subdomain.replace(/[^a-zA-Z0-9]/g, '')}`;

    this.tenantSchema = getTenantSchema(schemaName);
    this.tenantDb = drizzle(globalPool, { schema: this.tenantSchema });
  }

  // Tenant'a özel (İzole) veritabanı bağlantısı
  getDb() {
    return this.tenantDb;
  }

  // Global (Public) veritabanı bağlantısı (Tenants tablosu vb. için)
  getGlobalDb() {
    return globalDb;
  }
}
