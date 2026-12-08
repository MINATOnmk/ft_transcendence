import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

@Injectable()
export class ApiKeyThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(req: Record<string, any>): Promise<string> {
    if (typeof req.apiKeyHash !== 'string') {
      throw new Error('API key hash is missing before rate limiting');
    }
    return req.apiKeyHash;
  }
}
