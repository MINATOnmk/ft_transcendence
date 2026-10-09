import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
    constructor (@InjectRepository(User) private readonly usersRepository : Repository<User>) {}

    async creatUser(email : string, hashedPAssword : string) {
        const user = this.usersRepository.create({
            email,
            password  : hashedPAssword,
        });
        return this.usersRepository.save(user);
    }

    // normal use: no password
    async findByEmail(email: string): Promise<User | null> {
        return this.usersRepository.findOne({
            where: { email },
        });
    }


    // login only: includes the password hash
    async findByEmailWithPassword(email: string): Promise<User | null> {
        return this.usersRepository.findOne({
            where: { email },
            select: {
                id: true,
                email: true,
                role: true,
                password: true, // explicitly asked
            },
        });
    }

    async findById(id: string): Promise<User | null> {
        return this.usersRepository.findOne({
            where: { id },
        });
    }

    // for google auth
    async findOrCreateByEmail(email: string) {
        let user = await this.findByEmail(email);
        if (!user) {
            const newUser = await this.usersRepository.create({
                email,
                password : null,
            });
            // save user to db
            const user =  this.usersRepository.save(newUser);
        }
        return user;
    }
}
