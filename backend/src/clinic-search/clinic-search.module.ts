import { Module } from '@nestjs/common';
import { ClinicSearchController } from './clinic-search.controller.js';
import { ClinicSearchService } from './clinic-search.service.js';
import { Clinic } from '../clinic/entities/clinic.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClinicService } from '../clinic/clinic.service.js';
import { ClinicModule } from '../clinic/clinic.module.js';

@Module({
  imports: [ClinicModule],
  controllers: [ClinicSearchController],
  providers: [ClinicSearchService],
})
export class ClinicSearchModule {}
