<<<<<<< HEAD
import { Module } from '@nestjs/common';
import { WorkingHoursService } from './working-hours.service.js';
import { WorkingHoursController } from './working-hours.controller.js';

@Module({
=======
import { Module } from "@nestjs/common";
import { WorkingHoursService } from "./working-hours.service.js";
import { WorkingHoursController } from "./working-hours.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { WorkingHourClinic } from "./entities/working-hour-clinic.entity.js";
import { WorkingHourEmployee } from "./entities/working-hour-employee.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([WorkingHourClinic, WorkingHourEmployee])],
>>>>>>> main
  controllers: [WorkingHoursController],
  providers: [WorkingHoursService],
})
export class WorkingHoursModule {}
