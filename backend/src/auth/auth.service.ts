import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { User } from '../users/entities/user.entity.js';
import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import crypto from 'crypto'
import { SessionService } from '../session/session.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { ref } from 'process';
import { PatientService } from '../patient/patient.service.js';
import { randomBytes, createHash } from 'node:crypto';
import { TwoFactorAuthService } from './two-factor-auth/two-factor-auth.service.js';
@Injectable()
export class AuthService {
    constructor (
        private readonly usersService : UsersService,
        private readonly sessionService : SessionService, 
        private readonly jwtService : JwtService,
        private readonly patienService : PatientService, 
        private readonly twoFactorAuthService : TwoFactorAuthService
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

        // extract the password hash from the result that we return 
        const { password : _, ...saveUser } = user;
        return saveUser;
    }
    
    async checkIf2faEnable(user : any) {
        // check if 2FA is enabled for this user
        if (user.twoFactorEnabled) {
            const jti = crypto.randomUUID();
            await this.usersService.saveTwoFactorChallenge(user.id, jti);
            const tempToken = this.jwtService.sign(
                { sub: user.id, purpose: '2fa', jti },
                { expiresIn: '5m' },
            );
            return tempToken;
        }
        return null;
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
        const user = await this.usersService.createUser(email, hashedPAssword);

        // create the patien and link it whit thse user (one to one)
        await this.patienService.createPatient(user, registerData.firstName, registerData.lastName, registerData.phone);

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

    async logout(refreshToken : string |  undefined) {
        if (!refreshToken) return 
        await this.sessionService.deleteSession(refreshToken);  
    }
    async refresh(oldRefreshToken : string) {
        // check refresh token
        if (!oldRefreshToken) 
            throw new UnauthorizedException('Refresh token is required');
        
        // check if refresh token is valid and exist in the db
        const session = await this.sessionService.isSessionValid(oldRefreshToken);
        if (!session)
            throw new UnauthorizedException('Refresh token is invalid');

        // Only the request that deleted the session can refresh it.
        const deleted = await this.sessionService.deleteSession(oldRefreshToken);
        if (deleted.affected !== 1)
            throw new UnauthorizedException('Refresh token is invalid');

        // creates a new session row + new access token
        return this.login(session.user);
    }

    // change password
    async changePassword(userId : string, currentPassword : string, newPassword : string) {

        // check is user exist
        const user = await this.usersService.findByIdWithPassword(userId);
        if (!user)
            throw new NotFoundException(`User whit id ${userId} not found...`);
        // Google-only accounts have no password to change
        if (!user.password) 
            throw new BadRequestException('This account has no password. Use "Forgot password" to set one.',);

        // compare the old password whit the password in the db
        const isPasswordMatch = await argon2.verify(user.password, currentPassword);
        if (!isPasswordMatch)
            throw new BadRequestException('Current password is incorrect');

        if (currentPassword === newPassword)
            throw new BadRequestException('New password must be different from the current one');

        // change user's password and hash it then stor it in db
        const newHashedPassword = await argon2.hash(newPassword);
        await this.usersService.updatePassword(userId, newHashedPassword);

        // revoke the user's refresh tokens / sessions here
				await this.sessionService.deleteAllForUser(userId);

        return { message: 'Password changed successfully' };
    }

    private generateTokens(payload  : any) {

        // generate access token
        const accessToken = this.jwtService.sign(payload);

        // generate refersh token
        const refreshToken = crypto.randomBytes(32).toString('hex');

        return {accessToken, refreshToken};
    }

    getUserInfoFromAccessToken(token : string | undefined) {
        if (!token) return null;
        try {
            const payload = this.jwtService.verify(token);
            if (payload.purpose || !payload.role) return null;
            return { userId: payload.sub, email: payload.email, role: payload.role };
        } catch {
            return null;
        }
    }

    // used by the 2fa/verify route
    async verifyTwoFactorLogin(tempToken: string, code: string) {
      let payload: any;
      try {
        payload = this.jwtService.verify(tempToken);
      } catch (e : any) {
        throw new UnauthorizedException('Session expired, please log in again');
      }
      if (payload.purpose !== '2fa' || !payload.sub || !payload.jti)
        throw new UnauthorizedException('Invalid challenge, please log in again');

      const ok = await this.twoFactorAuthService.verifyLoginCode(payload.sub, code);
      if (!ok) throw new UnauthorizedException('Invalid code');

      const consumed = await this.usersService.consumeTwoFactorChallenge(payload.sub, payload.jti);
      if (!consumed)
        throw new UnauthorizedException('Challenge already used or replaced, please log in again');

      const user = await this.usersService.findById(payload.sub);
      return user;
    }

    async disable2FA(userId: string, code: string) {
        const isValid = await this.twoFactorAuthService.verifyLoginCode(userId, code);
        if (!isValid) throw new BadRequestException('Invalid code');

        return this.usersService.disable2FA(userId);
    }

}
