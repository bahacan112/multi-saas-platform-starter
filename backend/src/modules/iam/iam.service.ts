import { Injectable, InternalServerErrorException } from '@nestjs/common';

@Injectable()
export class IamService {
  private logtoEndpoint = process.env.LOGTO_ENDPOINT || 'http://localhost:3001';
  private m2mAppId = process.env.LOGTO_M2M_APP_ID || '';
  private m2mAppSecret = process.env.LOGTO_M2M_APP_SECRET || '';

  private async getAccessToken(): Promise<string> {
    try {
      const basicAuth = Buffer.from(
        `${this.m2mAppId}:${this.m2mAppSecret}`,
      ).toString('base64');
      const response = await fetch(`${this.logtoEndpoint}/oidc/token`, {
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

      if (!response.ok) {
        throw new Error(`Token fetch failed: ${response.statusText}`);
      }

      const data = (await response.json()) as { access_token: string };
      return data.access_token;
    } catch (error) {
      console.error('Logto M2M Token Error:', error);
      throw new InternalServerErrorException(
        'Cannot connect to Identity Provider',
      );
    }
  }

  async createTenantRole(
    tenantId: string,
    roleName: string,
  ): Promise<Record<string, unknown>> {
    const token = await this.getAccessToken();

    // Logto Management API çağrısı (Örnek)
    const response = await fetch(`${this.logtoEndpoint}/api/roles`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: `${tenantId}_${roleName}`,
        description: `Role ${roleName} for tenant ${tenantId}`,
      }),
    });

    if (!response.ok) {
      throw new InternalServerErrorException('Failed to create role');
    }

    return (await response.json()) as Record<string, unknown>;
  }
}
