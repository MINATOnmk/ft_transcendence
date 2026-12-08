import { ClinicModule } from "./clinic/clinic.module.js";
import { ClinicAdminModule } from "./clinic-admin/clinic-admin.module.js";
import { DoctorModule } from "./doctor/doctor.module.js";
import { ReceptionModule } from "./reception/reception.module.js";
import { WorkingHoursModule } from "./working-hours/working-hours.module.js";
import path from "path";
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { User } from "./users/entities/user.entity.js";
import { SessionModule } from './session/session.module.js';
import { PatientModule } from './patient/patient.module.js';
import { SuperUsersModule } from './super-users/super-users.module.js';
import { SuperUser } from "./super-users/entities/super-user.entity.js";
import { PasswordResetToken } from "./auth/entities/password-reset-token.entity.js";
import { MailModule } from "./mail/mail.module.js";
import { getDbConfig } from "./dbConfig.js";
import { ChatModule } from './chat/chat.module.js';
import { ClinicSearchModule } from "./clinic-search/clinic-search.module.js";
import { ScheduleModule } from '@nestjs/schedule';
import { ConfigModule, ConfigService } from "@nestjs/config";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { SpecialtiesModule } from "./specialties/specialties.module.js";
import { PatientMedicalModule } from './patient-medical/patient-medical.module.js';
import { APP_GUARD } from "@nestjs/core";
import { RateLimitModule } from "./common/rate-limit/rate-limit.module.js";
import { BookingModule } from './booking/booking.module.js';
import { SlotsModule } from './slots/slots.module.js';

import { DashboardModule } from "./dashboard/dashboard.module.js";
import { TasksService } from './tasks/tasks.service.js';
import { AccessModule } from "./common/access/access.module.js";
import { ResultsModule } from './results/results.module.js';
import { ContactModule } from "./contact/contact.module.js";
import { PublicApiModule } from "./public-api/public-api.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    //   envFilePath: path.resolve(process.cwd(), "../.env"),
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        return getDbConfig(configService);
      },
 
    }),
    ScheduleModule.forRoot(),

    AccessModule,
    ClinicModule,
    ClinicAdminModule,
    DoctorModule,
    ClinicSearchModule,
    ReceptionModule,
    WorkingHoursModule,
    AuthModule,
    UsersModule,
    SessionModule,
    PatientModule,
    SuperUsersModule,
    MailModule, // must selete (just for testing)
    ChatModule,
    SpecialtiesModule,
    PatientMedicalModule,
    RateLimitModule,
    BookingModule,
    SlotsModule,
    DashboardModule,
    ResultsModule,
    ContactModule,
    PublicApiModule,
  ],
  providers: [TasksService],
})
export class AppModule {}

