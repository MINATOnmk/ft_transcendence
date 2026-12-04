import { Global, Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ClinicAccessService } from "./clinic-access.service.js";
import { Doctor } from "@/doctor/entities/doctor.entity.js";
import { Reception } from "@/reception/entities/reception.entity.js";
import { ClinicAdmin } from "@/clinic-admin/entities/clinic-admin.entity.js";
import { Clinic } from "@/clinic/entities/clinic.entity.js";
import { Booking } from "@/booking/entities/booking.entity.js";
import { PatientEntity } from "@/patient/entities/patient.entity.js";

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([Doctor, Reception, ClinicAdmin, Clinic, Booking, PatientEntity])],
  providers: [ClinicAccessService],
  exports: [ClinicAccessService],
})
export class AccessModule {}
