import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { MedicalEntity } from './entities/medical.entity.js';
import { CreateMedical } from './dto/create-medical.dto.js';
import { UpdateMedical } from './dto/update-medical.dto.js';
import { PatientEntity } from '../patient/entities/patient.entity.js';

@Injectable()
export class PatientMedicalService {

    constructor(
        @InjectRepository(MedicalEntity) private readonly medicalRepository : Repository<MedicalEntity>,
        @InjectRepository(PatientEntity) private readonly patientRepository: Repository<PatientEntity>,
    ){}

    async getAll(){
        const medical = await this.medicalRepository.find()
        return medical
    }

    async getMedicalByPatientId(patientId: string): Promise<MedicalEntity> {
        const medical = await this.medicalRepository.findOneBy({ patient_id: patientId });
        if (!medical) {
            throw new NotFoundException('Medical profile not found');
        }

        return medical;
    }

    async setMedical(patientId: string, dto: CreateMedical): Promise<MedicalEntity> {
        const patient = await this.patientRepository.findOneBy({ id: patientId });
        if (!patient) {
            throw new NotFoundException('Patient not found');
        }

        const exists = await this.medicalRepository.findOneBy({ patient_id: patientId });
        if (exists) {
            throw new ConflictException('This patient already has a medical profile');
        }

        const medical = this.medicalRepository.create({
            ...dto,
            blood_type: dto.blood_type || null,
            patient_id: patient.id,
            patient,
        });
        try {
            return await this.medicalRepository.save(medical);
        } catch (err) {
            // two requests raced past the check above: patient_id is unique
            if (err instanceof QueryFailedError && (err as any).driverError?.code === '23505') {
                throw new ConflictException('This patient already has a medical profile');
            }
            throw err;
        }
    }

    async updateMedical(
        patientId: string,
        dto: UpdateMedical,
    ): Promise<MedicalEntity> {
        const medical = await this.medicalRepository.findOneBy({ patient_id: patientId });
        if (!medical) {
            throw new NotFoundException('Medical profile not found');
        }

        Object.assign(medical, dto);
        if (dto.blood_type === '') medical.blood_type = null; // "" from the form = not set
        return this.medicalRepository.save(medical);
    }

    private async findPatientByUserId(userId: string): Promise<PatientEntity> {
        const patient = await this.patientRepository.findOne({
            where: { user: { id: userId } },
        });
        if (!patient) {
            throw new NotFoundException('Patient profile not found');
        }
        return patient;
    }

    async getMedicalByUserId(userId: string): Promise<MedicalEntity> {
        const patient = await this.findPatientByUserId(userId);
        return this.getMedicalByPatientId(patient.id);
    }

    async setMedicalByUserId(userId: string, dto: CreateMedical): Promise<MedicalEntity> {
        const patient = await this.findPatientByUserId(userId);
        return this.setMedical(patient.id, dto);
    }

    async updateMedicalByUserId(userId: string, dto: UpdateMedical): Promise<MedicalEntity> {
        const patient = await this.findPatientByUserId(userId);
        return this.updateMedical(patient.id, dto);
    }

}
