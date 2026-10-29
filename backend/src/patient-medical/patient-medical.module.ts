import { Module } from '@nestjs/common';
import { PatientMedicalService } from './patient-medical.service.js';
import { PatientMedicalController } from './patient-medical.controller.js';

@Module({
  providers: [PatientMedicalService],
  controllers: [PatientMedicalController]
})
export class PatientMedicalModule {}
