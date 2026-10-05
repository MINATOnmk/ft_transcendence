<<<<<<< HEAD
import { Module } from '@nestjs/common';
import { ClinicService } from './clinic.service.js';
import { ClinicController } from './clinic.controller.js';

@Module({
=======
import { Module } from "@nestjs/common";
import { ClinicService } from "./clinic.service.js";
import { ClinicController } from "./clinic.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Clinic } from "./entities/clinic.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([Clinic])],
>>>>>>> main
  controllers: [ClinicController],
  providers: [ClinicService],
})
export class ClinicModule {}
