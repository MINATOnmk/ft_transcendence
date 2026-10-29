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

@Controller('auth')
export class AuthController {
    
    constructor (
        private readonly authService : AuthService,
        private readonly passwordResetService: PasswordResetService,
        private readonly twoFactorAuthService: TwoFactorAuthService,
    ) {}

    @UseGuards(LocalAuthGuard) 
    @Post("login")
    async login(@Req() req : any, @Res({ passthrough: true }) res : Response) {
        console.log("login");
        console.log(req.user);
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

    @Post("refresh")
    async refresh(@Req() req : Request, @Res({ passthrough: true }) res : Response) {
        console.log("refresh token endpoint called");
        const refreshTokenFromCookies = req.cookies?.refreshToken;
        console.log('Refresh Token:', refreshTokenFromCookies);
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
        console.log("logout endpoint");
        const refreshToken = req.cookies?.refreshToken;
        console.log(refreshToken);
        await this.authService.logout(refreshToken);
        // clear refresh and access token
        this.clearCookie("refreshToken", "/auth", res);
        this.clearCookie("accessToken", "/", res);

        return { message: 'Logged out' };
    }

    @UseGuards(GoogleAuthGuard)
    @Get("google")
    googleLogin() {
        console.log("google here");
    }

    @UseGuards(GoogleAuthGuard) 
    @Get("google/callback")
    async googleCallback(@Req() req : any, @Res({ passthrough: true }) res : Response) {
        console.log("google callback here");
        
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
        return res.redirect('http://localhost:5173/dashboard');
        // return response;
    }


    // for test guards
    @UseGuards(JwtAuthGuard)
    @Get("me")
    userProfile(@Req() req : any) {
        console.log(req.user);
        return req.user;
    }


    // change password
    @UseGuards(JwtAuthGuard)
    @Post('change-password')
    @HttpCode(200)                    
    changePassword(@Body() dto : ChangePasswordDto, @Req() req : any) {
        return this.authService.changePassword(req.user.userId, dto.currentPassword, dto.newPassword);
    }

    // forgot password
    @Post("forgot-password")
    @HttpCode(200)
    forgotPassword(@Body() dto : ForgotPasswordDto) {
        console.log("forgot password");
        return this.passwordResetService.forgotPassword(dto.email);
    }

    // reset password
    @Post('reset-password')
    @HttpCode(200)
    resetPassword(@Body() dto : ResetPasswordDto) {
        return this.passwordResetService.resetPassword(dto.token, dto.newPassword);
    }

    // helper method for set the refresh token in the browser cookie
    private setRefreshTokenCookie(res : Response, refreshToken : string) {
        console.log(`refreshToken -> ${refreshToken}`);
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: false, // true in prod (HTTPS)
            sameSite: 'lax',
            path: '/auth', // Restrict cookie transmission strictly to the refresh endpoint
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
    }

    // helper method for set the access token in the browser cookie
    private setAccessTokenCookie(res : Response, accessToken : string) {
        console.log(`accessToken -> ${accessToken}`);
        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: false, // true in prod (HTTPS)
            sameSite: 'lax',
            path: '/', // send the cookie to all the endpoint
            maxAge: 20 * 60 * 1000,
        });
    }

    private clearCookie(tokenName : string, tokenPath : string , res : Response) {
        res.clearCookie(tokenName, {
            path: tokenPath, // must match the path used when the cookie was set
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
        });
    }

    //=======2fa==========
    
@UseGuards(JwtAuthGuard) 
@Post('2fa/setup')
async setupTwoFactorAuth(@Req() req: any): Promise<{ qrCode: string }> {
    const userId = req.user.userId;
    console.log(userId);
    
    await this.twoFactorAuthService.generateSecret(userId);
    
    const qrCode =
    await this.twoFactorAuthService.generateQrCode(userId);
    
    return { qrCode };
}


@UseGuards(JwtAuthGuard) 
@Post('2fa/enable')
async enableTwoFactorAuth(@Req() req: any, @Body() dto: VerifyTwoFactorDto) {
  return this.twoFactorAuthService.verifyAndEnable(
    req.user.userId,
    dto.code,
  );
}

@Post('2fa/verify')
async verify2FA(@Body() dto: Verify2FADto, @Res({ passthrough: true }) res: Response,) {

    console.log("hereeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee")
    console.log(dto)
    const user = await this.authService.verifyTwoFactorLogin(dto.tempToken, dto.code);
    return this.finishLogin(user, res);
}

    //====================
}
  