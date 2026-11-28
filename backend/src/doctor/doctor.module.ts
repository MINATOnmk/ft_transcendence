import { Module } from "@nestjs/common";
import { DoctorService } from "./doctor.service.js";
import { DoctorController } from "./doctor.controller.js";
import { Doctor } from "./entities/doctor.entity.js";
import { TypeOrmModule } from "@nestjs/typeorm";
// import { ClinicAdminModule } from "../clinic-admin/clinic-admin.module.js";
import { ClinicModule } from "../clinic/clinic.module.js";
import { UsersModule } from "../users/users.module.js";
import { SpecialtiesModule } from "@/specialties/specialties.module.js";

@Module({
  imports: [TypeOrmModule.forFeature([Doctor]), ClinicModule, UsersModule, SpecialtiesModule],
  controllers: [DoctorController],
  providers: [DoctorService],
  exports: [DoctorService],
})
export class DoctorModule {}
