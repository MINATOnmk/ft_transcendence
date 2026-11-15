import { Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service.js';
import { DashboardController } from './dashboard.controller.js';
import { ReceptionModule } from '@/reception/reception.module.js';
import { PatientModule } from '@/patient/patient.module.js';
import { DoctorModule } from '@/doctor/doctor.module.js';
import { ClinicModule } from '@/clinic/clinic.module.js';


@Module({
    imports: [
    ClinicModule,
    DoctorModule,
    ReceptionModule,
    PatientModule,
  ],
  providers: [DashboardService],
  controllers: [DashboardController]
})
export class DashboardModule {}
