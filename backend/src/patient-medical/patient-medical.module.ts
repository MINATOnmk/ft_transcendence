import { Module } from '@nestjs/common';
import { PatientMedicalService } from './patient-medical.service.js';
import { PatientMedicalController } from './patient-medical.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicalEntity } from './entities/medical.entity.js';
import { PatientEntity } from '../patient/entities/patient.entity.js';

@Module({
 // imports: [TypeOrmModule.forFeature([MedicalEntity])],
  imports: [TypeOrmModule.forFeature([MedicalEntity, PatientEntity])],
  providers: [PatientMedicalService],
  controllers: [PatientMedicalController]
})
export class PatientMedicalModule {}
