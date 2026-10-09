import { Controller, Post, Get, Req, Res, Body, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import type { Response } from 'express';
import { RegisterDto } from './dto/register.dto.js';
import { LocalAuthGuard } from './guards/local-auth.guard.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { GoogleAuthGuard } from './guards/google-auth.guard.js';

@Controller('auth')
export class AuthController {
    
    constructor (private readonly authService : AuthService) {}

    @UseGuards(LocalAuthGuard)
    @Post("login")
    async login(@Req() req : any, @Res({ passthrough: true }) res : Response) {
        const {accessToken, refreshToken, user} = await this.authService.login(req.user);

        // set the refresh token in browser cookie
        this.setRefreshTokenCookie(res, refreshToken);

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

    @Post("register")
    async register(@Body() registerData : RegisterDto, @Res({ passthrough: true }) res : Response) {

        const {user, accessToken, refreshToken } = await this.authService.register(registerData);

        // set the refresh token in browser cookie
        this.setRefreshTokenCookie(res, refreshToken);
 
        // return the response whit access_token 
        const response =  {
            msg : "User registered successfully",
            accessToken,
            user : {
                id : user.id,
                email : user.email, 
            }   
        }
        return response;
    }

    @Post("refresh")
    refresh() {

    }

    @Post("logout")
    logout() {

    }

    @UseGuards(GoogleAuthGuard)
    @Get("google")
    google() {

    }

    @UseGuards(GoogleAuthGuard)
    @Get("google/callback")
    async googleCallback(@Req() req : any, @Res({ passthrough: true }) res : Response) {
        const {accessToken, refreshToken, user} = await this.authService.login(req.user);

        // set the refresh token in browser cookie
        this.setRefreshTokenCookie(res, refreshToken);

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

    // helper method
    private setRefreshTokenCookie(res : Response, refreshToken : string) {
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: false, // true in prod (HTTPS)
            sameSite: 'lax',
            path: '/api/auth/refresh', // Restrict cookie transmission strictly to the refresh endpoint
            maxAge: 7 * 24 * 60 * 60 * 1000, // 5 min just for test i have to change it; (5 hours not MIN)
        });
    }
}
