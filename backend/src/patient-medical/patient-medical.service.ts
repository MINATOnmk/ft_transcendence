import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MedicalEntity } from './entities/medical.entity.js';
import { CreateMedical } from './dto/create-medical.dto.js';
import { CreatePatientDto } from '../patient/dto/update-patient.dto.js';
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

    async setMedical(patientId: string, dto: CreateMedical){
        const patient = await this.patientRepository.findOneBy({id: patientId});
        if (!patient) throw new NotFoundException("Patient not found");


        const exists = await this.medicalRepository.findOneBy({ patient_id: patientId });
        if (exists) throw new ConflictException('This patient already has a medical profile');

        const medical = this.medicalRepository.create({ ...dto, patient_id: patientId });
        return this.medicalRepository.save(medical);
    }

}
