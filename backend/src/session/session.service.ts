import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import { Session } from './entities/session.entity.js';
import { createHash } from 'crypto';
@Injectable()
export class SessionService {

    constructor(@InjectRepository(Session) private readonly sessionRepository: Repository<Session>,) {}

    private hashToken(token: string): string {
        return createHash('sha256').update(token).digest('hex');
    }

    async createSession(userId : string, token : string, expiresAt : Date ) {
        const session = this.sessionRepository.create({
            tokenHash : this.hashToken(token),
            expiresAt,
            userId
        })
        return this.sessionRepository.save(session);
    }
    
    // returns the session only if it exists and is not expired
    async isSessionValid(refreshToken: string) : Promise<Session | null> {
        const session = await this.sessionRepository.findOne({
            where: { tokenHash : this.hashToken(refreshToken) },
            relations: {
                user: true,
            },
        });
        
        if (!session) return null;
        
        if (session.expiresAt < new Date()) {
            await this.sessionRepository.delete({ id: session.id }); // clean it up
            return null;
        }
        return session;
    }

   // logout (this device)
    async deleteSession(refreshToken: string) {
      return this.sessionRepository.delete({ tokenHash: this.hashToken(refreshToken) });
    }
    
   // logout from all devices
   async deleteAllForUser(userId: string) {
     return this.sessionRepository.delete({ userId });
  }
  
    // cron job: remove expired rows
    async deleteExpired() {
        await this.sessionRepository.delete({ expiresAt: LessThan(new Date()) });
    }
    
}
