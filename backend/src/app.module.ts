<<<<<<< HEAD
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
=======
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ClinicModule } from "./clinic/clinic.module.js";
import { ClinicAdminModule } from "./clinic-admin/clinic-admin.module.js";
import { DoctorModule } from "./doctor/doctor.module.js";
import { ReceptionModule } from "./reception/reception.module.js";
import { WorkingHoursModule } from "./working-hours/working-hours.module.js";
import path from "path";
import { Clinic } from "./clinic/entities/clinic.entity.js";
import { ClinicAdmin } from "./clinic-admin/entities/clinic-admin.entity.js";
import { Doctor } from "./doctor/entities/doctor.entity.js";
import { Reception } from "./reception/entities/reception.entity.js";
import { WorkingHourClinic } from "./working-hours/entities/working-hour-clinic.entity.js";
import { WorkingHourEmployee } from "./working-hours/entities/working-hour-employee.entity.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: path.resolve(process.cwd(), "../.env"),
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        // console.log(`
        // {
        //     ${path.resolve(process.cwd(), "../.env")}
        //     ${configService.get<string>("DATABASE_HOST")},
        //     ${configService.get<number>("DATABASE_PORT", 3306)},
        //     ${configService.get<string>("DATABASE_USER")},
        //     ${configService.get<string>("DATABASE_PASSWORD")},
        //     ${configService.get<string>("DATABASE_NAME")}
        // }`);
        return {
          type: "mysql",
          host: configService.get<string>("DATABASE_HOST"),
          port: configService.get<number>("DATABASE_PORT", 3306),
          username: configService.get<string>("DATABASE_USER"),
          password: configService.get<string>("DATABASE_PASSWORD"),
          database: configService.get<string>("DATABASE_NAME"),
          entities: [Clinic, ClinicAdmin, Doctor, Reception, WorkingHourClinic, WorkingHourEmployee],
          autoLoadEntities: true,
          synchronize: true,
          //   ssl: {
          //     rejectUnauthorized: false, // Required for Aiven SSL connections
          //   },
        };
      },
    }),
>>>>>>> main
    ClinicModule,
    ClinicAdminModule,
    DoctorModule,
    ReceptionModule,
    WorkingHoursModule,
<<<<<<< HEAD
],
=======
  ],
>>>>>>> main
  controllers: [],
  providers: [],
})
export class AppModule {}
