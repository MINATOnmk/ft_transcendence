import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PatientEntity } from './entities/patient.entity.js';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity.js';
import { CreatePatientDto } from './dto/create-patient.dto.js';

@Injectable()
export class PatientService {

    constructor(
        @InjectRepository(PatientEntity) private readonly patientRepository : Repository<PatientEntity>,
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
    ) {}

    async createPatient(user : User, firstName: string, lastName: string, phone?: string) {
        const patient = this.patientRepository.create({
          user: user,
          firstName: firstName,
          lastName: lastName,
          phone: phone ?? null,
        });

        return this.patientRepository.save(patient);
    }

    async updateByUserId(userId: string, dto: CreatePatientDto) {
        const patient = await this.patientRepository.findOne({
            where: { user: { id: userId } },
        });
        const existing = await this.patientRepository.findOneBy(
            { cin: dto.cin },
        );
        if (existing && existing.user_id !== userId) {
            throw new ConflictException(
                `A patient with this cin already exists`,
            );
        }

        if (!patient) throw new NotFoundException('Patient profile not found');

        Object.assign(patient, dto);          // copies only the fields that were sent
        const savedPatient = await this.patientRepository.save(patient);
        return {
            ...savedPatient,
            isProfileComplete: Boolean(savedPatient.cin && savedPatient.dateOfBirth && savedPatient.gender && savedPatient.address),
        }
    }


    async updateAvatar(userId: string, photo_url: string) {
        const patient = await this.patientRepository.findOne({
            where: { user: { id: userId } },
        });
        if (!patient) throw new NotFoundException('Patient profile not found');
        patient.photo_url = photo_url;
        return this.patientRepository.save(patient);
    }

    async updateById(id: string, dto: CreatePatientDto) {
        const patient = await this.patientRepository.findOne({where : {id}});
        const existing = await this.patientRepository.findOneBy(
            { cin: dto.cin },
        );
        if (existing && existing.id !== id) {
            throw new ConflictException(
                `A patient with this cin already exists`,
            );
        }
        if (!patient) throw new NotFoundException(`Patient profile with ${id} not found`);
        Object.assign(patient, dto);
        const savedPatient = await this.patientRepository.save(patient);
        return {
            ...savedPatient,
            isProfileComplete: Boolean(savedPatient.cin && savedPatient.dateOfBirth && savedPatient.gender && savedPatient.address),
        }
    }


    async findByUserId(userId: string) {
        const patient =  await this.patientRepository.findOne({
            where: { user: { id: userId } },
            relations: { user: true },
        });
        if (!patient)
            throw new NotFoundException('Patient profile not found');
        // Only the 2FA flag is needed from the user row (for the settings page)
        const { user, ...rest } = patient;
        return {
            ...rest,
            twoFactorEnabled: Boolean(user?.twoFactorEnabled),
            isProfileComplete: Boolean(patient.cin && patient.dateOfBirth && patient.gender && patient.address),
        }
    }

    async findOneByUserId(userId: string) {
        const patient = await this.patientRepository.findOne({
            where: { user_id: userId },
            relations: { user: true },
        });
        if (!patient)
            throw new NotFoundException(`a patient with user id ${userId} not found`);
        return {
            success: true,
            data: {
                ...patient,
                isProfileComplete: Boolean(patient.cin && patient.dateOfBirth && patient.gender && patient.address),
            },
            timestamp: new Date().toISOString(),
        };
    }

    async findById(id: string) : Promise<PatientEntity | null>{
        return this.patientRepository.findOne({
            where: { id },
        });
    }

    async findAll() {
        const patients = await this.patientRepository.find();
        return patients;
    }

    async findPatientById(id: string) {
        const patient = await this.patientRepository.findOne({
            where: { id },
        });

        if (!patient) {
            throw new NotFoundException(`a patient with id ${id} not found`);
        }

        return patient;
    }

    // deletes the patient's user account (patient + medical profile cascade from it)
    async deletePatientById(id: string) {
        const patient = await this.patientRepository.findOne({
            where: { id },
            relations: {
                user: true,
            },
        });
        if (!patient) throw new NotFoundException(`Patient with ${id} not found`);

        await this.usersRepository.delete({ id: patient.user.id });  // remove the user in user table
    }

    // patient deleting their own account
    async deleteByUserId(userId: string) {
        const patient = await this.patientRepository.findOneBy({ user_id: userId });
        if (!patient) throw new NotFoundException("Patient profile not found");
        await this.usersRepository.delete({ id: userId });
    }

    async countPatients(): Promise<number> {
        return this.patientRepository.count();
    }
}
