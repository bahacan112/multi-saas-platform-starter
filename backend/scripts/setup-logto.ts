import * as dotenv from 'dotenv';
import * as path from 'path';

// eslint-disable-next-line @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const logtoEndpoint = process.env.LOGTO_ENDPOINT || 'https://auth.baha.tr';
const m2mAppId = process.env.LOGTO_M2M_APP_ID;
const m2mAppSecret = process.env.LOGTO_M2M_APP_SECRET;
const apiIndicator =
  process.env.LOGTO_API_RESOURCE_INDICATOR || 'http://localhost:3001/api';

async function getAccessToken() {
  const basicAuth = Buffer.from(`${m2mAppId}:${m2mAppSecret}`).toString(
    'base64',
  );
  const res = await fetch(`${logtoEndpoint}/oidc/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${basicAuth}`,
    },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      resource: 'https://default.logto.app/api',
      scope: 'all',
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Token alınamadı: ${error}`);
  }

  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

async function apiRequest<T = any>(
  token: string,
  path: string,
  method: string = 'GET',
  body?: Record<string, unknown>,
): Promise<T | null> {
  const res = await fetch(`${logtoEndpoint}/api/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const error = await res.text();
    console.warn(
      `[${method}] ${path} başarısız olabilir (zaten mevcut olabilir):`,
      error,
    );
    return null;
  }
  return (await res.json()) as T;
}

async function bootstrapLogto() {
  console.log('🚀 Logto otomatik kurulumu başlıyor...');
  try {
    const token = await getAccessToken();
    console.log('✅ M2M Token başarıyla alındı!');

    // 1. API Resource Oluştur
    console.log(`\n⚙️ API Kaynağı oluşturuluyor: ${apiIndicator}`);
    await apiRequest(token, 'resources', 'POST', {
      name: 'Antigravity Backend API',
      indicator: apiIndicator,
      accessTokenTtl: 3600,
    });

    // 2. Global Rolleri Oluştur
    console.log('\n⚙️ RBAC Rolleri oluşturuluyor...');
    const roles = [
      { name: 'SuperAdmin', description: 'Tüm sistemi yönetebilen yetkili' },
      {
        name: 'TenantAdmin',
        description: 'Sadece kendi tenantını yönetebilen yetkili',
      },
      { name: 'User', description: 'Standart kullanıcı' },
    ];

    for (const role of roles) {
      await apiRequest(token, 'roles', 'POST', role);
      console.log(`- Rol eklendi: ${role.name}`);
    }

    console.log('\n🎉 Logto Kurulumu Başarıyla Tamamlandı!');
    console.log(
      '   Artık frontend .env.local dosyanı kendi oluşturacağın bir "Traditional Web" uygulamasının App ID\'si ile güncelleyebilirsin!',
    );
  } catch (error) {
    console.error('❌ Kurulum sırasında hata oluştu:', error);
  }
}

bootstrapLogto().catch(console.error);
