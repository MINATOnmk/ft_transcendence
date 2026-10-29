
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../users/entities/user.entity.js';
import { TwoFactorAuthService } from './two-factor-auth.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [TwoFactorAuthService],
  exports: [TwoFactorAuthService],
})
export class TwoFactorAuthModule {}
