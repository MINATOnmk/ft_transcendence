import { Module } from '@nestjs/common';
import { ClinicSearchController } from './clinic-search.controller.js';
import { ClinicSearchService } from './clinic-search.service.js';
import { Clinic } from '../clinic/entities/clinic.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Doctor } from '../doctor/entities/doctor.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Clinic, Doctor])],
  controllers: [ClinicSearchController],
  providers: [ClinicSearchService],
})
export class ClinicSearchModule {}
