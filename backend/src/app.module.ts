
import { Module } from "@nestjs/common";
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
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { User } from "./users/entities/user.entity.js";
import { JwtModule } from "@nestjs/jwt";
import { SessionModule } from './session/session.module.js';
import { Session } from "./session/entities/session.entity.js";
import { PatientModule } from './patient/patient.module.js';
import { Patient } from "./patient/entities/patient.entity.js";
import { SuperUsersModule } from './super-users/super-users.module.js';
import { SuperUser } from "./super-users/entities/super-user.entity.js";
import { PasswordResetToken } from "./auth/entities/password-reset-token.entity.js";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MailModule } from "./mail/mail.module.js";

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
        console.log(`
        {
            ${path.resolve(process.cwd(), "../.env")}
            ${configService.get<string>("DATABASE_HOST")},
            ${configService.get<number>("DATABASE_PORT", 5432)},
            ${configService.get<string>("DATABASE_USER")},
            ${configService.get<string>("DATABASE_PASSWORD")},
            ${configService.get<string>("DATABASE_NAME")}
        }`);
        return {
          type: "postgres",
          host: configService.get<string>("DATABASE_HOST"),
          port: configService.get<number>("DATABASE_PORT", 5432),
          username: configService.get<string>("DATABASE_USER"),
          password: configService.get<string>("DATABASE_PASSWORD"),
          database: configService.get<string>("DATABASE_NAME"),
          entities: [Clinic, ClinicAdmin, Doctor, Reception, WorkingHourClinic, WorkingHourEmployee, User, Session, Patient, SuperUser, PasswordResetToken],
          autoLoadEntities: true,
          synchronize: true,
          //   ssl: {
          //     rejectUnauthorized: false, // Required for Aiven SSL connections
          //   },
        };
      },
    }),

    ClinicModule,
    ClinicAdminModule,
    DoctorModule,
    ReceptionModule,
    WorkingHoursModule,
    AuthModule,
    UsersModule,
    SessionModule,
    PatientModule,
    SuperUsersModule,
    MailModule, // must selete (just for testing)
  ],
})
export class AppModule {}
