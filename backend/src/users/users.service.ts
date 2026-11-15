import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { PatientService } from '../patient/patient.service.js';
import { UserRole } from '@/common/enums/role.enum.js';
// import { UserRole } from '../auth/enums/role.enum.js';

@Injectable()
export class UsersService {
    constructor (
        @InjectRepository(User) private readonly usersRepository : Repository<User>,
        private readonly patientService : PatientService,
    ) {}

    async createUser(email : string, hashedPAssword : string | null) {
        const user = this.usersRepository.create({
            email,
            password  : hashedPAssword,
        });
        return this.usersRepository.save(user);
    }

    async create(data: { email: string; password: string | null; role?: UserRole }) {
        const user = this.usersRepository.create(data);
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
                twoFactorEnabled : true,
            },
        });
    }

    async findById(id: string): Promise<User | null> {
        return this.usersRepository.findOne({
            where: { id },
        });
    }

    async findByIdWithPassword(id: string): Promise<User | null> {
        return this.usersRepository.findOne({
            where: { id },
            select: { id: true, email: true, role: true, password: true },
        });
    }

    async updatePassword(id: string, hashedPassword: string) {
        await this.usersRepository.update({ id }, { password: hashedPassword });
    }

    async findOrCreateGoogleUser(email: string, firstName: string, lastName: string) {
        const existing = await this.findByEmail(email);
        if (existing) return existing;
        
        const user = await this.createUser(email, null);

        const patient = await this.patientService.createPatient(user, firstName, lastName || '-');
        return user;
    }

    // delete user by id
    async deleteUserById(id : string) {
        await this.usersRepository.delete({id})
    }

    // ================
    async disbale2FA(userId : string) {
        await this.usersRepository.update(
            {id : userId},
            {twoFactorPendingSecret : null,
            twoFactorSecret : null,
            twoFactorEnabled : false
            }
        )
        return {
            "message" : "2FA Disbaled successfully"
        }
    }
}
