import { Module } from '@nestjs/common';
import { PatientService } from './patient.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patient } from './entities/patient.entity.js';
import { PatientController } from './patient.controller.js';
import { UsersModule } from '../users/users.module.js';
import { User } from '../users/entities/user.entity.js';

@Module({
  imports : [
    TypeOrmModule.forFeature([Patient, User])],
  providers: [PatientService],
  exports : [PatientService],
  controllers: [PatientController],
})
export class PatientModule {

}


