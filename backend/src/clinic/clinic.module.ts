import { Module } from "@nestjs/common";
import { ClinicService } from "./clinic.service.js";
import { ClinicController } from "./clinic.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Clinic } from "./entities/clinic.entity.js";
// import { ClinicAdminService } from "../clinic-admin/clinic-admin.service.js";
import { ClinicAdminModule } from "../clinic-admin/clinic-admin.module.js";

@Module({
  imports: [TypeOrmModule.forFeature([Clinic]), ClinicAdminModule],
  controllers: [ClinicController],
  providers: [ClinicService],
  exports: [ClinicService],
})
export class ClinicModule {}
