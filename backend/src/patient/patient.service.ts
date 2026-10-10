import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Patient } from './entities/patient.entity.js';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity.js';
import { UpdatePatientDto } from './dto/update-patient.dto.js';

@Injectable()
export class PatientService {

    constructor(@InjectRepository(Patient) private readonly patientRepository : Repository<Patient>) {}

    async createPatient(user : User, firstName: string, lastName: string, phone?: string) {
        const patient = this.patientRepository.create({
          user: user,
          firstName: firstName,
          lastName: lastName,
          phone: phone ?? null,
        });

        return this.patientRepository.save(patient);
    }

    // patient/patient.service.ts
    async updateByUserId(userId: string, dto: UpdatePatientDto) {
        const patient = await this.patientRepository.findOne({
            where: { user: { id: userId } },
        });

        if (!patient) throw new NotFoundException('Patient profile not found');

        Object.assign(patient, dto);          // copies only the fields that were sent
        const savedPatient = await this.patientRepository.save(patient);
        return {
            ...savedPatient,
            isProfileComplete: Boolean(savedPatient.cin && savedPatient.dateOfBirth && savedPatient.gender && savedPatient.address),
        }
    }

    async findByUserId(userId: string) {
        const patient =  await this.patientRepository.findOne({
            where: { user: { id: userId } },
        });
        if (!patient) 
            throw new NotFoundException('Patient profile not found');
        return {
            ...patient,
            isProfileComplete: Boolean(patient.cin && patient.dateOfBirth && patient.gender && patient.address),
        }
    }
    async findById(id: string) : Promise<Patient | null>{
        return this.patientRepository.findOne({
            where: { id },
        });
    }
}
