import LogtoClient from '@logto/next/server-actions';

export const logtoConfig = {
  endpoint: process.env.LOGTO_ENDPOINT || 'http://localhost:3001',
  appId: process.env.LOGTO_APP_ID || 'app_id',
  appSecret: process.env.LOGTO_APP_SECRET || 'app_secret',
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
  cookieSecret: process.env.LOGTO_COOKIE_SECRET || 'complex_password_at_least_32_characters_long',
  cookieSecure: process.env.NODE_ENV === 'production',
  resources: [process.env.LOGTO_API_RESOURCE_INDICATOR || 'http://localhost:3001/api'],
  scopes: ['organizations', 'roles'], // B2B Multi-tenant yapılandırması
};

export const logtoClient = new LogtoClient(logtoConfig);
