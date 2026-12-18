import { Injectable, UnauthorizedException, type ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { randomBytes } from 'node:crypto';
import type { Request, Response } from 'express';

@Injectable()
export class GoogleAuthGuard extends AuthGuard('google') {
  getAuthenticateOptions(context: ExecutionContext) {
    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();

    if (context.getHandler().name === 'googleLogin') {
      // Passport also accepts authorization codes on the login route.
      if (req.query.code !== undefined || req.body?.code !== undefined) {
        throw new UnauthorizedException('Unexpected Google authorization code');
      }

      const state = randomBytes(32).toString('hex');
      res.cookie('oauthState', state, {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 5 * 60 * 1000,
      });
      return { state };
    }

    const state = req.query.state;
    const savedState = req.cookies?.oauthState;
    res.clearCookie('oauthState', { secure: true, path: '/' });

    if (typeof state !== 'string' || !state || state !== savedState) {
      throw new UnauthorizedException('Invalid Google login state');
    }
    if (typeof req.query.code !== 'string' || !req.query.code) {
      throw new UnauthorizedException('Missing Google authorization code');
    }
    return {};
  }
}
