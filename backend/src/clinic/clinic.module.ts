import { Module } from "@nestjs/common";
import { ClinicService } from "./clinic.service.js";
import { ClinicController } from "./clinic.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Clinic } from "./entities/clinic.entity.js";
// import { ClinicAdminService } from "../clinic-admin/clinic-admin.service.js";
import { ClinicAdminModule } from "../clinic-admin/clinic-admin.module.js";
import { Cities } from "./entities/cities.entity.js";
import { CitiesService } from "./cities.service.js";
import { CitiesController } from "./cities.controller.js";
import { SpecialtiesModule } from "../specialties/specialties.module.js";
import { Doctor } from "@/doctor/entities/doctor.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([Clinic, Cities, Doctor]), ClinicAdminModule, SpecialtiesModule],
  controllers: [ClinicController, CitiesController],
  providers: [ClinicService, CitiesService],
  exports: [ClinicService, CitiesService],
})
export class ClinicModule {}
