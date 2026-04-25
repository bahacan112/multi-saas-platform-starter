import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { passportJwtSecret } from 'jwks-rsa';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      secretOrKeyProvider: passportJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        jwksUri: `${process.env.LOGTO_ENDPOINT}/oidc/jwks`,
      }),
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      audience: process.env.LOGTO_API_RESOURCE_INDICATOR,
      issuer: `${process.env.LOGTO_ENDPOINT}/oidc`,
      algorithms: ['RS256'],
    });
  }

  async validate(payload: any) {
    return {
      logtoId: payload.sub,
      roles: payload.roles || [],
      tenantId: payload.organization_id || null, // Veya özel claim
    };
  }
}
