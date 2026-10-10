// auth/google.strategy.ts
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service.js';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(config: ConfigService, private usersService: UsersService) {
    super({
      clientID: config.getOrThrow('GOOGLE_CLIENT_ID'),
      clientSecret: config.getOrThrow('GOOGLE_CLIENT_SECRET'),
      callbackURL: config.getOrThrow('GOOGLE_CALLBACK_URL'),
      scope: ['email', 'profile'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: any) {

    const email = profile.emails[0].value;
    const firstName = profile.name?.givenName || profile.displayName;
    const lastName = profile.name?.familyName || '';

    console.log(`email -> ${email}`);
    console.log(`email -> ${firstName}`);
    console.log(`email -> ${lastName}`);

    return await this.usersService.findOrCreateGoogleUser(email, firstName, lastName); // becomes req.user
  }
}
