// auth/jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UserRole } from '../../common/enums/role.enum.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      // tell Passport to extract the token from the 'access_token' cookie
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: any) => {
          let token = null;
          if (request && request.cookies) {
            token = request.cookies['accessToken'];
          }
          return token;
        },
      ]),
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
    });
  }

  // called only after the signature and expiry are verified
  async validate(payload: { sub: number; email: string, role : UserRole, purpose?: string }) {

		if (payload.purpose || !payload.role) {
      throw new UnauthorizedException('Invalid access token');
    }
		
		// becomes req.user
    return { userId: payload.sub, email: payload.email, role : payload.role }; 
  }
}