
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { ClinicModule } from "./clinic/clinic.module.js";
import { ClinicAdminModule } from "./clinic-admin/clinic-admin.module.js";
import { DoctorModule } from "./doctor/doctor.module.js";
import { ReceptionModule } from "./reception/reception.module.js";
import { WorkingHoursModule } from "./working-hours/working-hours.module.js";
import { PatientModule } from "./patient/patient.module.js";
import { ClinicSearchModule } from "./clinic-search/clinic-search.module.js";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "postgres",
      url: "postgresql://neondb_owner:npg_d4RoZFVtSlI2@ep-late-mountain-b565rdw3-pooler.c-7.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
      autoLoadEntities: true,
      synchronize: true, // Development only
    }),

    ClinicModule,
    ClinicAdminModule,
    DoctorModule,
    ReceptionModule,
    WorkingHoursModule,
    PatientModule,
    ClinicSearchModule,
  ],
})
export class AppModule {}
