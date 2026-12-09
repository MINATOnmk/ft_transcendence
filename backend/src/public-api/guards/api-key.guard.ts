import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHash, timingSafeEqual } from 'node:crypto';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    const providedApiKey = request.headers['x-api-key'];
    const secretKey = this.configService.get<string>('PUBLIC_API_KEY');

    if (!secretKey) {
      throw new Error('PUBLIC_API_KEY is missing in the environment variables');
    }

    if (typeof providedApiKey !== 'string' ) {
      throw new UnauthorizedException('Missing API key');
    }

    const provided = Buffer.from(providedApiKey);
    const secret = Buffer.from(secretKey);

    if (
      provided.length !== secret.length ||
      !timingSafeEqual(provided, secret)
    ) {
      throw new UnauthorizedException('Invalid API key');
    }

    // Create a api key hash for rate limiting
    request.apiKeyHash = createHash('sha256')
      .update(secretKey)
      .digest('hex');

    return true;
  }
}
