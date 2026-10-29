
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ClinicModule } from "./clinic/clinic.module.js";
import { ClinicAdminModule } from "./clinic-admin/clinic-admin.module.js";
import { DoctorModule } from "./doctor/doctor.module.js";
import { ReceptionModule } from "./reception/reception.module.js";
import { WorkingHoursModule } from "./working-hours/working-hours.module.js";
import path from "path";
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { SessionModule } from './session/session.module.js';
import { PatientModule } from './patient/patient.module.js';
import { SuperUsersModule } from './super-users/super-users.module.js';
import { getDbConfig } from "./dbConfig.js";
import { ChatModule } from './chat/chat.module.js';
import { NotificationModule } from './notification/notification.module.js';
import { ClinicSearchModule } from "./clinic-search/clinic-search.module.js";
import { SpecialtiesModule } from "./specialties/specialties.module.js";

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
        return getDbConfig(configService);
      },
    }),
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
    ChatModule,
    NotificationModule,
    SpecialtiesModule,
  ],
})
export class AppModule {}
