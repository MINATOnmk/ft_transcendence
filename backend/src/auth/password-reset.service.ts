import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { createHash, randomBytes } from 'node:crypto';
// import * as bcrypt from 'bcrypt';
import { PasswordResetToken } from './entities/password-reset-token.entity.js';
import { User } from '../users/entities/user.entity.js';
import { UsersService } from '../users/users.service.js';
import * as argon2  from 'argon2';
import { MailService } from '../mail/mail.service.js';
// import { MailService } from '../mail/mail.service.js';

const TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes

@Injectable()
export class PasswordResetService {
    private readonly logger = new Logger(PasswordResetService.name);

    constructor(
        @InjectRepository(PasswordResetToken)
        private readonly tokenRepository: Repository<PasswordResetToken>,
        private readonly usersService: UsersService,
        private readonly mailService: MailService, // just for testing
        // private readonly dataSource: DataSource,
    ) {}

    private hash(token: string) {
        return createHash('sha256').update(token).digest('hex');
    }

    // ... forgotPassword and resetPassword below
    async forgotPassword(email: string) {
        // 1. find the user
        const user = await this.usersService.findByEmail(email.trim());

        if (user) {

            // 2. delete old tokens of this user (only the latest link works)
            await this.tokenRepository.delete({ userId: user.id });

            // 3. create the secret code
            const rawToken = randomBytes(32).toString('hex');
            console.log('token -> ' + rawToken);

            // 4. hash the rawToken
            const tokenHash = createHash('sha256').update(rawToken).digest('hex');

            // 5. create and save new password reset token + expiry date

            const newPasswordResetToken = this.tokenRepository.create({
                userId: user.id,
                tokenHash,
                expiresAt: new Date(Date.now() + TOKEN_TTL_MS),
            })
    
            const savedPasswordResetToken = await this.tokenRepository.save(newPasswordResetToken);

            // 6. TEMPORARY: print the original code (email comes later)
            console.log('RESET TOKEN:', rawToken);

             await this.mailService.sendResetLink(user.email, rawToken);   // sends the email
        }

        // same answer whether the user exists or not
        return { message: 'If this email exists, a reset link was sent.' };
    }

    async resetPassword(token : string, newPassword : string) {
        
        // 1. hash the token 
        const tokenHash = createHash('sha256').update(token).digest('hex');

        // 2. look for it in the database
        const record = await this.tokenRepository.findOne({ where: { tokenHash } });

        // 3. not found, or too old -> reject
        if (!record || record.expiresAt < new Date()) {
            if (record) await this.tokenRepository.delete({ id: record.id }); // clean the expired row
            throw new BadRequestException('Invalid or expired token');
        }

        // hash the new password
        const hashedPassword = await argon2.hash(newPassword);
        await this.usersService.updatePassword(record.userId, hashedPassword);

        // 5. delete the token so the link works only once
        await this.tokenRepository.delete({ id: record.id });

        return { message: 'Password reset successfully' };
    }
}