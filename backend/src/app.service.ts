import { Injectable } from '@nestjs/common';
import { DbService } from './db/db.service';

@Injectable()
export class AppService {
  constructor(private readonly dbService: DbService) {}

  getHello(): string {
    return 'Hello World!';
  }

  async testDb() {
    const db = this.dbService.getDb();
    const schema = this.dbService.tenantSchema;

    // 1. Veri ekleyelim
    await db
      .insert(schema.testContent)
      .values({
        title: 'İzole Ortam Testi',
        content: 'Bu içerik sadece bu tenanta aittir!',
      })
      .execute();

    // 2. Eklenen verileri çekelim
    const allContent = await db.select().from(schema.testContent).execute();

    return {
      message: 'İzole veritabanı testi başarılı!',
      tenant_veri_sayisi: allContent.length,
      veriler: allContent,
    };
  }
}
