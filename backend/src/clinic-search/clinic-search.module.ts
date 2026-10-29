import { Module } from '@nestjs/common';
import { ClinicSearchController } from './clinic-search.controller.js';
import { ClinicSearchService } from './clinic-search.service.js';
import { Clinic } from '../clinic/entities/clinic.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Doctor } from '../doctor/entities/doctor.entity.js';
import { DoctorService } from '../doctor/doctor.service.js';
import { DoctorModule } from '../doctor/doctor.module.js';

@Module({
  imports: [DoctorModule],
  controllers: [ClinicSearchController],
  providers: [ClinicSearchService],
})
export class ClinicSearchModule {}
