import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePatientDto } from './dto/create-patient.dto/create-patient.dto.js';
import { UpdatePatientDto } from './dto/update-patient.dto/update-patient.dto.js';
import { PatientEntity } from './entities/patient.entity/patient.entity.js';

@Injectable()
export class PatientService {
    constructor(
        @InjectRepository(PatientEntity)
        private readonly patientRepository: Repository<PatientEntity>,
    ){}

    async create(createPatientDto: CreatePatientDto) {
        const patient = this.patientRepository.create({
            ...createPatientDto,
            date_of_birth: new Date(createPatientDto.date_of_birth),
        });

        await this.patientRepository.save(patient);
        return { success: true, data: patient, timestamp: new Date().toISOString() };
    }

    async findAll() {
        const patients = await this.patientRepository.find();
        return { success: true, data: patients, timestamp: new Date().toISOString() };
    }

    async findOne(id: string) {
        const patient = await this.patientRepository.findOne({
            where: { id: Number(id) },
        });

        if (!patient) {
            throw new NotFoundException(`a patient with id ${id} not found`);
        }

        return { success: true, data: patient, timestamp: new Date().toISOString() };
    }

    async update(id: string, updatePatientDto: UpdatePatientDto) {
        const patient = (await this.findOne(id)).data;

        Object.assign(patient, {
            ...updatePatientDto,
            ...(updatePatientDto.date_of_birth !== undefined && {
                date_of_birth: new Date(updatePatientDto.date_of_birth),
            }),
        });

        await this.patientRepository.save(patient);
        return { success: true, data: patient, timestamp: new Date().toISOString() };
    }

    async remove(id: string) {
        const result = await this.patientRepository.delete({ id: Number(id) });

        if (result.affected === 0) {
            throw new NotFoundException(`a patient with id ${id} not found`);
        }

        return { success: true, timestamp: new Date().toISOString() };
    }
}
