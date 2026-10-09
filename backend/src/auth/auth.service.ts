import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { User } from '../users/entities/user.entity.js';
import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import crypto from 'crypto'
import { SessionService } from '../session/session.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { ref } from 'process';

@Injectable()
export class AuthService {
    constructor (
        private readonly usersService : UsersService,
        private readonly sessionService : SessionService, 
        private readonly jwtService : JwtService,
    ) {}


    async validateUser(email : string, password : string) {

        // verify if email exist
        const user = await this.usersService.findByEmailWithPassword(email);
        if (!user || !user.password)
            return null;

        // verify that password match
        const isPasswordMatch = await argon2.verify(user.password, password);
        if (!isPasswordMatch)
            return null;

        // extract the password hash from the result that we return (security reason)
        const { password : _, ...saveUser } = user;
        return saveUser;
    }

    async login(user : any) {

        const payload = { sub: user.id, email: user.email, role: user.role };

        // generate accestToken and refreshToken
        const {accessToken, refreshToken} = this.generateTokens(payload);

        // the time that this refresh token will live wich is 7d
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);

        // creat and save new session in db
        await this.sessionService.createSession(user.id, refreshToken, expiresAt);

        return {
            user,
            accessToken,
            refreshToken,
        }
    }

    async register(registerData : RegisterDto) {
        const {email, password} = registerData;

        //  check if email already exist
        const isEmailExist = await this.usersService.findByEmail(email);
        if (isEmailExist)
            throw new BadRequestException("Email already in use");
        
        // hash the password;
        const hashedPAssword = await argon2.hash(password);

        // create and save the user in db
        const user = await this.usersService.creatUser(email, hashedPAssword);

        // generate accestToken and refreshToken
         const payload = { sub: user.id, email: user.email, role: user.role };
        const {accessToken, refreshToken} = this.generateTokens(payload);

        // the time that this refresh token will live wich is 7d
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);

        // creat and save new session in db
        await this.sessionService.createSession(user.id, refreshToken, expiresAt);

        return {
            user, 
            accessToken,
            refreshToken
        };
    }

    private generateTokens(payload  : any) {

        // generate access token
        const accessToken = this.jwtService.sign(payload);

        // generate refersh token
        const refreshToken = crypto.randomBytes(32).toString('hex');

        return {accessToken, refreshToken};
    }

}
