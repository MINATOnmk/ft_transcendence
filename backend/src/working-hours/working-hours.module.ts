import { Module } from "@nestjs/common";
import { WorkingHoursService } from "./working-hours.service.js";
import { WorkingHoursController } from "./working-hours.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { WorkingHourClinic } from "./entities/working-hour-clinic.entity.js";
import { WorkingHourEmployee } from "./entities/working-hour-employee.entity.js";
import { ClinicModule } from "../clinic/clinic.module.js";
import { UsersModule } from "../users/users.module.js";

@Module({
  imports: [TypeOrmModule.forFeature([WorkingHourClinic, WorkingHourEmployee]), ClinicModule, UsersModule],
  controllers: [WorkingHoursController],
  providers: [WorkingHoursService],
  exports:[WorkingHoursService]
})
export class WorkingHoursModule {}
