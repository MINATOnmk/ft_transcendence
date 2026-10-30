import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MedicalEntity } from './entities/medical.entity.js';
import { CreateMedical } from './dto/create-medical.dto.js';

@Injectable()
export class PatientMedicalService {

    constructor(
        @InjectRepository(MedicalEntity) private readonly medicalRepository : Repository<MedicalEntity> 
    ){}

    async getAll(){
        const medical = await this.medicalRepository.find()
        return medical
    }

    async createPatient(dto: CreateMedical){
        
    }


    
}
