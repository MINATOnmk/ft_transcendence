// src/common/rate-limit/smart-throttler.guard.ts
import { Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import {
  ThrottlerGuard,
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

  protected async getTracker(req: Record<string, any>): Promise<string> {
    // 1. Logged in? Count by user ID
    const token = req.cookies?.accessToken;
    if (token) {
      try {
        const payload = this.jwtService.verify(token);
        console.log(`user:${payload.sub}`)
        return `user:${payload.sub}`;
      } catch {
        // fake or expired token: continue as anonymous
      }
    }

    // 2. Email in the body? Count by email
    const email = req.body?.email;
    if (typeof email === 'string') {
        console.log(`email:${email.trim().toLowerCase()}`);
      return `email:${email.trim().toLowerCase()}`;
    }

    // 3. Nothing else known: count by IP
    console.log(`ip:${req.ip}`);
    return `ip:${req.ip}`;
  }
}
