import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { BullModule } from '@nestjs/bullmq';
import { CacheModule } from '@nestjs/cache-manager';
import crypto from 'crypto';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DbModule } from './db/db.module';
import { AuthModule } from './modules/auth/auth.module';
import { IamModule } from './modules/iam/iam.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    // 1. Asenkron Logging
    LoggerModule.forRoot({
      pinoHttp: {
        transport:
          process.env.NODE_ENV !== 'production'
            ? { target: 'pino-pretty' }
            : undefined,
        genReqId: (req: any) =>
          req.headers['x-request-id'] || crypto.randomUUID(),
      },
    }),
    // 2. Rate Limiting (1 dakikada max 100 istek)
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),
    // 3. Redis & BullMQ Arka Plan Kuyrukları
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
      },
    }),
    // 4. Redis Caching
    CacheModule.register({
      isGlobal: true,
      ttl: 5000, // Varsayılan 5 saniye
    }),

    DbModule,
    AuthModule,
    IamModule,
    HealthModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard, // Global Rate Limit koruması
    },
  ],
})
export class AppModule {}
