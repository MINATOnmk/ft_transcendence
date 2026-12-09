import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';

import { DoctorModule } from '../doctor/doctor.module.js';
import { ApiKeyThrottlerGuard } from './guards/api-key-throttler.guard.js';
import { ApiKeyGuard } from './guards/api-key.guard.js';
import { PublicDoctorController } from './public-doctor.controller.js';

@Module({
  imports: [
    DoctorModule,
    ThrottlerModule.forRoot([
      {
        ttl: 60_000,
        limit: 10,
      },
    ]),
  ],
  controllers: [PublicDoctorController],
  providers: [ApiKeyGuard, ApiKeyThrottlerGuard],
})
export class PublicApiModule {}