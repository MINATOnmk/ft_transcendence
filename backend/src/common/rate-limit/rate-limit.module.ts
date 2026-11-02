import { Module } from '@nestjs/common';
import { AuthModule } from '../../auth/auth.module.js';
import { ThrottlerModule } from '@nestjs/throttler';
import { GLOBAL_THROTTLE } from './rate-limit.constants.js';
import { APP_GUARD } from '@nestjs/core';
import { CustomThrottlerGuard } from './throttler.guard.js';

@Module({
    imports : [
        AuthModule,
        ThrottlerModule.forRoot([
            GLOBAL_THROTTLE.long,
        ]),
    ],
    providers: [{ provide: APP_GUARD, useClass: CustomThrottlerGuard }],
})
export class RateLimitModule {}
