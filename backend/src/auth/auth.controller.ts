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

@Controller('auth')
export class AuthController {
    
    constructor (
        private readonly authService : AuthService,
        private readonly passwordResetService: PasswordResetService
    ) {}

    @UseGuards(LocalAuthGuard)
    @Post("login")
    async login(@Req() req : any, @Res({ passthrough: true }) res : Response) {
        const {accessToken, refreshToken, user} = await this.authService.login(req.user);

        // set the refresh and access token in browser cookie
        this.setRefreshTokenCookie(res, refreshToken);
        this.setAccessTokenCookie(res, accessToken);

        // send the response
        const response = {
            msg : "success login",
            user : {
                id : req.user.id,
                email : req.user.email,
                role : req.user.role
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
    googleLogin() {}

    @UseGuards(GoogleAuthGuard)
    @Get("google/callback")
    async googleCallback(@Req() req : any, @Res({ passthrough: true }) res : Response) {
        
        // get access token and refresh token
        const {accessToken, refreshToken, user} = await this.authService.login(req.user);

        // set the refresh token in browser cookie
        this.setRefreshTokenCookie(res, refreshToken);
        this.setAccessTokenCookie(res, accessToken);

        // send the response
        const response = {
            msg : "success login",
            accessToken,
            user : {
                id : req.user.id,
                email : req.user.email,
            }
        }
        return response;
    }


    // for test guards
    @UseGuards(JwtAuthGuard)
    @Get("me")
    userProfile(@Req() req : any) {
        console.log(req.user);
        return "my profile"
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
        console.log(`refresh token -> ${refreshToken}`);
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
        console.log(`access token -> ${accessToken}`);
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
}
