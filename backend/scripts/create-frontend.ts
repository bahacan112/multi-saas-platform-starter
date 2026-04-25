import fs from 'fs';
import path from 'path';

const logtoEndpoint = 'https://auth.baha.tr';
const appId = 'be8pzz2shn5sl90frgsrd';
const appSecret = 'jl75sik7YOxMjahcon9iXLwMl7RCwiy8';

async function run() {
  const basicAuth = Buffer.from(appId + ':' + appSecret).toString('base64');
  const params = new URLSearchParams({
    grant_type: 'client_credentials',
    resource: 'https://default.logto.app/api',
    scope: 'all',
  });

  // 1. Get Token
  const tokenRes = await fetch(logtoEndpoint + '/oidc/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: 'Basic ' + basicAuth,
    },
    body: params,
  });
  const tokenData = (await tokenRes.json()) as { access_token: string };
  const token = tokenData.access_token;

  // 2. Create Application
  const createAppRes = await fetch(logtoEndpoint + '/api/applications', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: 'Frontend (Next.js)',
      type: 'Traditional',
      description: 'Created by Antigravity',
      oidcClientMetadata: {
        redirectUris: ['http://localhost:3000/api/logto/callback'],
        postLogoutRedirectUris: ['http://localhost:3000/'],
      },
    }),
  });

  const appData = (await createAppRes.json()) as {
    id?: string;
    secret?: string;
  };
  if (!appData.id) {
    console.error('Failed to create app:', appData);
    process.exit(1);
  }

  // 3. Write to .env.local
  const envPath = path.resolve(__dirname, '../../frontend/.env.local');
  let envContent = fs.readFileSync(envPath, 'utf8');

  envContent = envContent.replace(
    /LOGTO_ENDPOINT=".+"/,
    `LOGTO_ENDPOINT="${logtoEndpoint}"`,
  );
  envContent = envContent.replace(
    /LOGTO_APP_ID=".+"/,
    `LOGTO_APP_ID="${appData.id}"`,
  );
  envContent = envContent.replace(
    /LOGTO_APP_SECRET=".+"/,
    `LOGTO_APP_SECRET="${appData.secret}"`,
  );

  fs.writeFileSync(envPath, envContent);
  console.log('✅ Basariyla uyguluma olusturuldu ve env guncellendi!');
  console.log('App ID:', appData.id);
}
run().catch(console.error);
