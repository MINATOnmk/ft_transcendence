import { Module } from '@nestjs/common';
import { ConfigModule } from "@nestjs/config";
// import { TypeOrmModule } from '@nestjs/typeorm';
import { ClinicModule } from './clinic/clinic.module.js';
import { ClinicAdminModule } from './clinic-admin/clinic-admin.module.js';
import { DoctorModule } from './doctor/doctor.module.js';
import { ReceptionModule } from './reception/reception.module.js';
import { WorkingHoursModule } from './working-hours/working-hours.module.js';


@Module({
  imports: [
    ConfigModule.forRoot(),
    // TypeOrmModule.forRoot({
    //   type: "postgres",
    //   host: process.env.DATABASE_HOST,
    //   port: parseInt(process.env.DATABASE_PORT || "21766"),
    //   username: process.env.DATABASE_USER,
    //   password: process.env.DATABASE_PASSWORD,
    //   database: process.env.DATABASE_NAME,
    //   entities: [],
    //   //   autoLoadEntities: true,
    //   synchronize: false,
    //   ssl: {
    //     rejectUnauthorized: false, // Required for Aiven SSL connections
    //   },
    // }),
    ClinicModule,
    ClinicAdminModule,
    DoctorModule,
    ReceptionModule,
    WorkingHoursModule,
],
  controllers: [],
  providers: [],
})
export class AppModule {}
