<<<<<<< HEAD
import { Module } from '@nestjs/common';
import { DoctorService } from './doctor.service.js';
import { DoctorController } from './doctor.controller.js';

@Module({
=======
import { Module } from "@nestjs/common";
import { DoctorService } from "./doctor.service.js";
import { DoctorController } from "./doctor.controller.js";
import { Doctor } from "./entities/doctor.entity.js";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
  imports: [TypeOrmModule.forFeature([Doctor])],
>>>>>>> main
  controllers: [DoctorController],
  providers: [DoctorService],
})
export class DoctorModule {}
