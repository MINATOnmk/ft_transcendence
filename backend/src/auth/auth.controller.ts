import { Controller, Post, Get, Req, Res, Body, UseGuards, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersService } from '../users/users.service.js';
import type { Response ,Request } from 'express';
import { RegisterDto } from './dto/register.dto.js';
import { LocalAuthGuard } from './guards/local-auth.guard.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { GoogleAuthGuard } from './guards/google-auth.guard.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { SetupTwoFactorDto } from './dto/setup-two-factor.dto.js';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { PasswordResetService } from './password-reset.service.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';
import { TwoFactorAuthService } from './two-factor-auth/two-factor-auth.service.js';
import { VerifyTwoFactorDto } from './two-factor-auth/dto/verify-two-factor.dto.js';
import { Verify2FADto } from './dto/verify-2fa.dto.js';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
    
    constructor (
        private readonly authService : AuthService,
        private readonly usersService: UsersService,
        private readonly passwordResetService: PasswordResetService,
        private readonly twoFactorAuthService: TwoFactorAuthService,
    ) {}
      
    @UseGuards(ThrottlerGuard, LocalAuthGuard)
    @Post("login")
    async login(@Req() req : any, @Res({ passthrough: true }) res : Response) {
        const tempToken = await this.authService.checkIf2faEnable(req.user);
        if (tempToken != null) {
            return {requires2FA: true, tempToken}
        }
        return this.finishLogin(req.user, res);
    } 
 
    private async finishLogin(userInfo: any, res: Response) {
        const {accessToken, refreshToken, user} = await this.authService.login(userInfo);

        // set the refresh and access token in browser cookie
        this.setRefreshTokenCookie(res, refreshToken);
        this.setAccessTokenCookie(res, accessToken);

        const response = {
            msg : "success login",
            user : {
                id : user.id,
                email : user.email,
                role : user.role
            }
        }
        return response;
    }

    @Post("register")
    async register(@Body() registerData : RegisterDto, @Res({ passthrough: true }) res : Response) {

        const {user, accessToken, refreshToken } = await this.authService.register(registerData);

        // set the refresh and access token in browser cookie
        this.setRefreshTokenCookie(res, refreshToken);
        this.setAccessTokenCookie(res, accessToken);

        const response =  {
            msg : "User registered successfully",
            user : {
                id : user.id,
                email : user.email,
                role : user.role 
            }   
        }
        return response;
    }

    @Post("refresh")
    async refresh(@Req() req : Request, @Res({ passthrough: true }) res : Response) {
        const refreshTokenFromCookies = req.cookies?.refreshToken;
        const {accessToken, refreshToken, user} = await this.authService.refresh(refreshTokenFromCookies);

        // set the refresh and access token in browser cookie
        this.setRefreshTokenCookie(res, refreshToken);
        this.setAccessTokenCookie(res, accessToken);


        const response = {
            msg : "token refreshed successfully",
            user : {
                id : user.id,
                email : user.email,
                role : user.role,
            }
        }
        return response;
    }

    @Post("logout")
    @HttpCode(200)
    async logout(@Req() req : Request, @Res({passthrough : true}) res : Response) {
        const refreshToken = req.cookies?.refreshToken;
        await this.authService.logout(refreshToken);
        // clear refresh and access token
				this.clearCookie("refreshToken", "/api/auth", res);
        this.clearCookie("accessToken", "/", res);

        return { message: 'Logged out' };
    }

    @UseGuards(GoogleAuthGuard)
    @Get("google")
    googleLogin() {
    }

    @UseGuards(GoogleAuthGuard) 
    @Get("google/callback")
    async googleCallback(@Req() req : any, @Res() res : Response) {
        const { googleId, email, firstName, lastName } = req.user;
        const user = await this.usersService.findOrCreateGoogleUser(
            googleId, email, firstName, lastName,
        );
        if (!user) {
            return res.redirect('/login?error=google_conflict');
        }

        const tempToken = await this.authService.checkIf2faEnable(user);
        if (tempToken != null) {
            return res.redirect(`/verify-2fa#tempToken=${tempToken}`);
        }
        // get access token and refresh token
        const {accessToken, refreshToken} = await this.authService.login(user);

        // set the refresh token in browser cookie
        this.setRefreshTokenCookie(res, refreshToken);
        this.setAccessTokenCookie(res, accessToken);

        return res.redirect('/dashboard');
    }

    @Get("session")
    async session(@Req() req : Request, @Res({ passthrough: true }) res : Response) {
        const user = this.authService.getUserInfoFromAccessToken(req.cookies?.accessToken);
        if (user) return { user };

        const oldRefreshToken = req.cookies?.refreshToken;
        if (!oldRefreshToken) return { user: null };
        try {
            const { accessToken, refreshToken, user } = await this.authService.refresh(oldRefreshToken);
            this.setRefreshTokenCookie(res, refreshToken);
            this.setAccessTokenCookie(res, accessToken);
            return { user: { userId: user.id, email: user.email, role: user.role } };
        } catch {
            // expired or revoked session: forget the old cookies
            this.clearCookie("refreshToken", "/api/auth", res);
            this.clearCookie("accessToken", "/", res);
            return { user: null };
        }
    }


    // change password
    @UseGuards(JwtAuthGuard, ThrottlerGuard)
    @Post('change-password')
    @HttpCode(200)                    
    changePassword(@Body() dto : ChangePasswordDto, @Req() req : any) {
        return this.authService.changePassword(req.user.userId, dto.currentPassword, dto.newPassword);
    }

    // forgot password
    @UseGuards(ThrottlerGuard)
    @Throttle({ account: { limit: 3, ttl: 15 * 60_000 } })
    @Post("forgot-password")
    @HttpCode(200)
    forgotPassword(@Body() dto : ForgotPasswordDto) {
        return this.passwordResetService.forgotPassword(dto.email);
    }

    // reset password
    @UseGuards(ThrottlerGuard)
    @Post('reset-password')
    @HttpCode(200)
    resetPassword(@Body() dto : ResetPasswordDto) {
        return this.passwordResetService.resetPassword(dto.token, dto.newPassword);
    }

    // helper method for set the refresh token in the browser cookie
    private setRefreshTokenCookie(res : Response, refreshToken : string) {
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            path: '/api/auth',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
    }

    // helper method for set the access token in the browser cookie
    private setAccessTokenCookie(res : Response, accessToken : string) {
        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            path: '/', 
            maxAge: 15 * 60 * 1000,
        });
    }

    private clearCookie(tokenName : string, tokenPath : string , res : Response) {
        res.clearCookie(tokenName, {
            path: tokenPath,
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
        });
    }


@UseGuards(JwtAuthGuard, ThrottlerGuard)
@Post('2fa/setup')
async setupTwoFactorAuth(@Req() req: any, @Body() dto: SetupTwoFactorDto) {
    return this.twoFactorAuthService.setup(req.user.userId, dto.currentPassword);
}

@UseGuards(JwtAuthGuard, ThrottlerGuard)
@Post('2fa/enable')
async enableTwoFactorAuth(@Req() req: any, @Body() dto: VerifyTwoFactorDto) {
  return this.twoFactorAuthService.verifyAndEnable(
    req.user.userId,
    dto.code,
  );
}

@UseGuards(ThrottlerGuard)
@Throttle({
  account: {
    limit: 5,
    ttl: 5 * 60_000,
    getTracker: (req) => typeof req.body?.tempToken === 'string' ? req.body.tempToken : req.ip,
  },
})
@Post('2fa/verify')
async verify2FA(@Body() dto: Verify2FADto, @Res({ passthrough: true }) res: Response,) {

    const user = await this.authService.verifyTwoFactorLogin(dto.tempToken, dto.code);
    return this.finishLogin(user, res);
}

@UseGuards(JwtAuthGuard, ThrottlerGuard)
@Post("2fa/disable")
disable2FA(@Req() req: any, @Body() dto: VerifyTwoFactorDto) {
    return this.authService.disable2FA(req.user.userId, dto.code);
}

}
