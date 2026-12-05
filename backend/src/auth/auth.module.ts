import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';
import { SessionModule } from '../session/session.module.js';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './strategies/local.strategy.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { GoogleStrategy } from './strategies/google.strategy.js';
import { PatientModule } from '../patient/patient.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PasswordResetToken } from './entities/password-reset-token.entity.js';
import { PasswordResetService } from './password-reset.service.js';
import { MailModule } from '../mail/mail.module.js';
import { TwoFactorAuthModule } from './two-factor-auth/two-factor-auth.module.js';

@Module({
  imports : [
      MailModule, // just for test sending emails must delete it
      UsersModule, 
      SessionModule, 
      PassportModule,
      PatientModule,
      JwtModule.registerAsync({
      global : true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
          secret: config.getOrThrow<string>('JWT_SECRET'),
          signOptions: { expiresIn: '15m' },
        }),
      }),
      TypeOrmModule.forFeature([PasswordResetToken]),
      TwoFactorAuthModule,
    ],
  controllers: [AuthController],
  providers: [AuthService, PasswordResetService, LocalStrategy, JwtStrategy, GoogleStrategy]
})
export class AuthModule {} 