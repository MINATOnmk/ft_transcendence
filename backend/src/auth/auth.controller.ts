import { Controller, Post, Get, Req, Res, Body, UseGuards, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import type { Response ,Request } from 'express';
import { RegisterDto } from './dto/register.dto.js';
import { LocalAuthGuard } from './guards/local-auth.guard.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { GoogleAuthGuard } from './guards/google-auth.guard.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { PasswordResetService } from './password-reset.service.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';
import { TwoFactorAuthService } from './two-factor-auth/two-factor-auth.service.js';
import { VerifyTwoFactorDto } from './two-factor-auth/dto/verify-two-factor.dto.js';
import { Verify2FADto } from './dto/verify-2fa.dto.js';
import { Throttle } from '@nestjs/throttler';
import { AUTH_THROTTLE } from '../common/rate-limit/rate-limit.constants.js';

@Controller('auth')
export class AuthController {
    
    constructor (
        private readonly authService : AuthService,
        private readonly passwordResetService: PasswordResetService,
        private readonly twoFactorAuthService: TwoFactorAuthService,
    ) {}
      
    @Throttle(AUTH_THROTTLE.login)
    @UseGuards(LocalAuthGuard) 
    @Post("login")
    async login(@Req() req : any, @Res({ passthrough: true }) res : Response) {
        const tempToken = this.authService.checkIf2faEnable(req.user);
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

        // send the response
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

    @Throttle(AUTH_THROTTLE.register)
    @Post("register")
    async register(@Body() registerData : RegisterDto, @Res({ passthrough: true }) res : Response) {

        const {user, accessToken, refreshToken } = await this.authService.register(registerData);

        // set the refresh and access token in browser cookie
        this.setRefreshTokenCookie(res, refreshToken);
        this.setAccessTokenCookie(res, accessToken);

 
        // return the response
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

    @Throttle(AUTH_THROTTLE.refresh)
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

    @Throttle(AUTH_THROTTLE.logout)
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

    @Throttle(AUTH_THROTTLE.google)
    @UseGuards(GoogleAuthGuard)
    @Get("google")
    googleLogin() {
    }

    @Throttle(AUTH_THROTTLE.google)
    @UseGuards(GoogleAuthGuard) 
    @Get("google/callback")
    async googleCallback(@Req() req : any, @Res() res : Response) {
        
				const tempToken = this.authService.checkIf2faEnable(req.user);
        if (tempToken != null) {
            return res.redirect(`/verify-2fa#tempToken=${tempToken}`);
        }
        // get access token and refresh token
        const {accessToken, refreshToken, user} = await this.authService.login(req.user);

        // set the refresh token in browser cookie
        this.setRefreshTokenCookie(res, refreshToken);
        this.setAccessTokenCookie(res, accessToken);

        // send the response
        const response = {
            msg : "success login",
            user : {
                id : req.user.id,
                email : req.user.email,
            }
        }
        // return res.redirect('http://localhost:5173/dashboard');
        return res.redirect('/dashboard');
        // return response;
    }

    @Throttle(AUTH_THROTTLE.session)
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


    // for test guards
    @UseGuards(JwtAuthGuard)
    @Get("me")
    userProfile(@Req() req : any) {
        return req.user;
    }


    // change password
    @Throttle(AUTH_THROTTLE.changePassword)
    @UseGuards(JwtAuthGuard)
    @Post('change-password')
    @HttpCode(200)                    
    changePassword(@Body() dto : ChangePasswordDto, @Req() req : any) {
        return this.authService.changePassword(req.user.userId, dto.currentPassword, dto.newPassword);
    }

    // forgot password
    @Throttle(AUTH_THROTTLE.forgotPassword)
    @Post("forgot-password")
    @HttpCode(200)
    forgotPassword(@Body() dto : ForgotPasswordDto) {
        return this.passwordResetService.forgotPassword(dto.email);
    }

    // reset password
    @Throttle(AUTH_THROTTLE.resetPassword)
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
            path: '/api/auth', // Restrict cookie transmission strictly to the refresh endpoint
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
    }

    // helper method for set the access token in the browser cookie
    private setAccessTokenCookie(res : Response, accessToken : string) {
        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            path: '/', // send the cookie to all the endpoint
            maxAge: 15 * 60 * 1000,
        });
    }

    private clearCookie(tokenName : string, tokenPath : string , res : Response) {
        res.clearCookie(tokenName, {
            path: tokenPath, // must match the path used when the cookie was set
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
        });
    }

    //=======2fa==========

    @Throttle(AUTH_THROTTLE.twoFaSetup)
@UseGuards(JwtAuthGuard) 
@Post('2fa/setup')
async setupTwoFactorAuth(@Req() req: any): Promise<{ qrCode: string }> {
    const userId = req.user.userId;
    
    await this.twoFactorAuthService.generateSecret(userId);
    
    const qrCode =
    await this.twoFactorAuthService.generateQrCode(userId);
    
    return { qrCode };
}

    @Throttle(AUTH_THROTTLE.twoFaEnable)
@UseGuards(JwtAuthGuard) 
@Post('2fa/enable')
async enableTwoFactorAuth(@Req() req: any, @Body() dto: VerifyTwoFactorDto) {
  return this.twoFactorAuthService.verifyAndEnable(
    req.user.userId,
    dto.code,
  );
}

@Throttle(AUTH_THROTTLE.twoFaVerify)
@Post('2fa/verify')
async verify2FA(@Body() dto: Verify2FADto, @Res({ passthrough: true }) res: Response,) {

    const user = await this.authService.verifyTwoFactorLogin(dto.tempToken, dto.code);
    return this.finishLogin(user, res);
}

@UseGuards(JwtAuthGuard) 
@Post("2fa/disable")
disable2FA(@Req() req: any) {
    return this.authService.Disable2FA(req.user.userId);    
}
    //====================
}
  