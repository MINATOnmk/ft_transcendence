import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { PatientService } from '../patient/patient.service.js';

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
    // async findOrCreateByEmail(email: string) {
    //     let user = await this.findByEmail(email);
    //     if (!user) {
    //         const newUser = await this.usersRepository.create({
    //             email,
    //             password : null,
    //         });
    //         // save user to db
    //         const user =  this.usersRepository.save(newUser);
    //     }
    //     return user;
    // }

    async findOrCreateGoogleUser(email: string, firstName: string, lastName: string) {
        const existing = await this.findByEmail(email);
        if (existing) return existing;
        
        const user = await this.createUser(email, null);

        const patient = await this.patientService.createPatient(user, firstName, lastName || '-');
        console.log("user -> ");
        console.log(user);
        console.log("patient -> ");
        console.log(patient);
        return user;
    }
}   
