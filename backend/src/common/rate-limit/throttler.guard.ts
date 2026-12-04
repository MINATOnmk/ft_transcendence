// src/common/rate-limit/smart-throttler.guard.ts
import { Injectable, type ExecutionContext } from '@nestjs/common';
import { WsException } from '@nestjs/websockets';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import {
  ThrottlerGuard,
	type ThrottlerLimitDetail,
  type ThrottlerModuleOptions,
  ThrottlerStorage,
  InjectThrottlerOptions,
  InjectThrottlerStorage,
} from '@nestjs/throttler';

@Injectable()
export class CustomThrottlerGuard extends ThrottlerGuard {
  constructor(
    @InjectThrottlerOptions() options: ThrottlerModuleOptions,
    @InjectThrottlerStorage() storage: ThrottlerStorage,
    reflector: Reflector,
    private readonly jwtService: JwtService,
  ) {
    super(options, storage, reflector);
  }

	protected getRequestResponse(context: ExecutionContext) {
    if (context.getType() === 'ws') {
      return { req: context.switchToWs().getClient(), res: {} };
    }
    return super.getRequestResponse(context);
  }

  protected async throwThrottlingException(context: ExecutionContext, detail: ThrottlerLimitDetail) {
    if (context.getType() === 'ws') throw new WsException('Too many requests');
    return super.throwThrottlingException(context, detail);
  }

  protected async getTracker(req: Record<string, any>): Promise<string> {

		if (req.data?.userId) {
      return `user:${req.data.userId}`;
    }

    // 1. Logged in? Count by user ID
    const token = req.cookies?.accessToken;
    if (token) {
      try {
        const payload = this.jwtService.verify(token);
        return `user:${payload.sub}`;
      } catch {
        // fake or expired token: continue as anonymous
      }
    }

    // 2. Email in the body? Count by email
    const email = req.body?.email;
    if (typeof email === 'string') {
      return `email:${email.trim().toLowerCase()}`;
    }

    // 3. Nothing else known: count by IP
    return `ip:${req.ip}`;
  }
}
