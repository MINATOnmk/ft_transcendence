import { Module } from '@nestjs/common';
import { PatientService } from './patient.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patient } from './entities/patient.entity.js';
import { PatientController } from './patient.controller.js';

@Module({
  imports : [TypeOrmModule.forFeature([Patient])],
  providers: [PatientService],
  exports : [PatientService],
  controllers: [PatientController],
})
export class PatientModule {


}


